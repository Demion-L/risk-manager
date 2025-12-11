import { 
  type ReactNode, 
  useState, 
  useEffect, 
  useRef,
  useCallback 
} from "react";
import { Navigate } from "react-router-dom";
import { AuthContext, type AuthContextValue, type AuthMessage } from "./AuthContext";
import { useAuth } from "./useAuth";

const isBroadcastChannelSupported = () => {
  return typeof window !== 'undefined' && 'BroadcastChannel' in window;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem("user");
    }
    return null;
  });
  
  const [supportsMultiTab, setSupportsMultiTab] = useState(true);
  const channelRef = useRef<BroadcastChannel | null>(null);
  const isInitializedRef = useRef(false);


  useEffect(() => {
    if (!isBroadcastChannelSupported()) {
      const timer = setTimeout(() => setSupportsMultiTab(false), 0);
      return () => clearTimeout(timer);
    }

    try {
      channelRef.current = new BroadcastChannel('risk_app_auth');
      const channel = channelRef.current;

      if (!isInitializedRef.current) {
        channel.postMessage({
          type: "SYNC_REQUEST",
          payload: {},
        });
        isInitializedRef.current = true;
      }

      return () => {
        if (channelRef.current) {
          channelRef.current.close();
          channelRef.current = null;
        }
      };
    } catch (error) {
      console.error("Failed to create BroadcastChannel:", error);
    }
  }, []);

  useEffect(() => {
    if (!channelRef.current) return;

    const channel = channelRef.current;

    const handleMessage = (event: MessageEvent<AuthMessage>) => {
      const { type, payload } = event.data;
      
      const updateState = () => {
        switch (type) {
          case 'LOGIN':
            if (payload.user && payload.user !== user) {
              setUser(payload.user);
              localStorage.setItem('user', payload.user);
            }
            break;
          case 'LOGOUT':
            setUser(null);
            localStorage.removeItem('user');
            break;
          case 'SYNC_RESPONSE':
            if (payload.user && payload.user !== user) {
              setUser(payload.user);
              localStorage.setItem('user', payload.user);
            }
            break;
          case "SYNC_REQUEST":
            channel.postMessage({
              type: "SYNC_RESPONSE",
              payload: { user },
            });
            break;
        }
      };

      if (typeof requestAnimationFrame !== 'undefined') {
        requestAnimationFrame(updateState);
      } else {
        setTimeout(updateState, 0);
      }
    };

    const handleMessageError = () => {
      setTimeout(() => setSupportsMultiTab(false), 0);
    };

    channel.addEventListener('message', handleMessage);
    channel.addEventListener('messageerror', handleMessageError);

    return () => {
      channel.removeEventListener('message', handleMessage);
      channel.removeEventListener('messageerror', handleMessageError);
    };
  }, [user]);

  useEffect(() => {
    if (!isBroadcastChannelSupported()) {
      const handler = () => {
        const storedUser = localStorage.getItem('user');
        if (storedUser !== user) {
          setTimeout(() => {
            setUser(storedUser);
          }, 0);
        }
      };
      
      window.addEventListener('storage', handler);
      return () => window.removeEventListener('storage', handler);
    }
  }, [user]);

const login = useCallback((username: string) => {
  if (!username.trim()) return;

  setUser(username);
  localStorage.setItem("user", username);

  channelRef.current?.postMessage({
    type: "LOGIN",
    payload: { user: username },
  });
}, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("user");

    channelRef.current?.postMessage({
      type: "LOGOUT",
      payload: {},
    });
  }, []);


  const value: AuthContextValue = {
    user,
    login,
    logout,
    supportsMultiTab
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};
