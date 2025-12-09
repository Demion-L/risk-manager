import DataLoader from "dataloader";
import { Category, ICategory } from "../models/Category";
import { Types } from "mongoose";


export function createCategoryLoader() {
  return new DataLoader<string, ICategory | null>(async (keys) => {
    const uniqueKeys = [...new Set(keys)];
    
    const validIds: Types.ObjectId[] = [];
    const keyToIndexMap = new Map();
    
    uniqueKeys.forEach((key, index) => {
      try {
        const objectId = new Types.ObjectId(key);
        validIds.push(objectId);
        keyToIndexMap.set(key, index);
      } catch {
        console.warn(`Invalid ObjectId: ${key}`);
      }
    });
    
    let categories: ICategory[] = [];
    if (validIds.length > 0) {
      categories = await Category.find({
        _id: { $in: validIds }
      });
    }
    
    const categoryMap = new Map<string, ICategory>();
    categories.forEach(cat => {
      categoryMap.set(cat._id.toString(), cat);
    });
    
    return keys.map(key => categoryMap.get(key) || null);
  });
}