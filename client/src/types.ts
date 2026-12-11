export type Category = {
  id: string;
  name: string;
  description?: string;
  createdBy: string;
};

export type Risk = {
  id: string;
  name: string;
  description: string;
  status: string;
  createdBy: string;
  category?: Category;
};

export type GetRisksResponse = {
  risks: {
    items: Risk[];
    total: number;
  };
};

export type GetCategoriesResponse = {
  categories: {
    items: Category[];
    total: number;
  };
};
