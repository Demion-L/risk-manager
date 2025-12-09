import { Category } from "../models/Category";
import { Risk } from "../models/Risk";
import { Types } from "mongoose";

export const resolvers = {
  Query: {
    categories: async (_: any, { page = 1, limit = 20, search }: any) => {
      const filter: any = {};

      if (search) {
        filter.$or = [
          { name: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },
        ];
      }

      const total = await Category.countDocuments(filter);

      const items = await Category.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit);

      return { items, total, page, limit };
    },

    risks: async (_: any, { page = 1, limit = 20, search, hideResolved = false }: any) => {
      const filter: any = {};

      if (hideResolved) filter.status = "Unresolved";

      if (search) {
        filter.$or = [
          { name: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },
        ];
      }

      const total = await Risk.countDocuments(filter);

      const items = await Risk.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit);

      return { items, total, page, limit };
    },
  },

  Risk: {
    id: (risk: any) => risk._id.toString(),

    category: (risk: any, _: any, { loaders }: any) => {
      return loaders.category.load(risk.categoryId.toString());
    },
  },

  Category: {
    id: (cat: any) => cat._id.toString(),
  },


  Mutation: {
    addCategory: async (_: any, { name, description, createdBy }: any) => {
      return await Category.create({ name, description, createdBy });
    },

    removeCategory: async (_: any, { id }: any) => {
      await Category.findByIdAndDelete(id);
      return true;
    },

    updateCategoryField: async (_: any, { id, field, value }: any) => {
      const allowed = ["name", "description"];

      if (!allowed.includes(field)) {
        throw new Error("Field not editable");
      }

      const update: any = { [field]: value };

      const updated = await Category.findByIdAndUpdate(id, update, { new: true });
      return updated;
    },


    addRisk: async (_: any, { name, description, categoryId, status, createdBy }: any) => {
      return await Risk.create({
        name,
        description,
        categoryId: new Types.ObjectId(categoryId),
        status,
        createdBy,
      });
    },

    removeRisk: async (_: any, { id }: any) => {
      await Risk.findByIdAndDelete(id);
      return true;
    },

    updateRiskStatus: async (_: any, { id, status }: any) => {
      const updated = await Risk.findByIdAndUpdate(id, { status }, { new: true });
      return updated;
    },

    updateRiskField: async (_: any, { id, field, value }: any) => {
      const allowed = ["name", "description"];

      if (!allowed.includes(field)) {
        throw new Error("Field not editable");
      }

      const update: any = { [field]: value };

      const updated = await Risk.findByIdAndUpdate(id, update, { new: true });
      return updated;
    },
  },
};
