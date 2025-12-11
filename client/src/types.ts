export type Category = { _id: string; name: string };

export type Risk = {
  _id: string;
  name: string;
  description: string;
  category?: Category;
};

export type GetRisksResponse = {
  risks: {
    items: Risk[];
    total: number;
  };
};

export type GetCategoriesResponse = {
  categories: Category[];
};
