import { useEffect, useState } from "react";
import { fetchCategories, createCategory } from "../services/api";

export function useCategories() {
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    async function loadCategories() {
      const data = await fetchCategories();
      setCategories(data.map((c: any) => c.name));
    }

    loadCategories();
  }, []);

  const addCategory = async (name: string) => {
    const newCategory = await createCategory(name);
    setCategories((prev) => [...prev, newCategory.name]);
  };

  return {
    categories,
    addCategory,
  };
}