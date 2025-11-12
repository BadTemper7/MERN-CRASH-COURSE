import { create } from "zustand";

export const useProducStore = create((set) => ({
  products: [],
  setProducts: (products) => set({ products }),

  // Create a new product
  createProduct: async (newProduct) => {
    if (!newProduct.name || !newProduct.image || !newProduct.price) {
      return { success: false, message: "Please fill in all fields." };
    }
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      });

      const data = await res.json();

      if (!data.success) {
        return {
          success: false,
          message: data.message || "Failed to create product",
        };
      }

      // Add new product to state
      set((state) => ({ products: [...state.products, data.data || data] }));

      return { success: true, message: "Product created successfully." };
    } catch (error) {
      return {
        success: false,
        message: error.message || "Something went wrong",
      };
    }
  },

  // Fetch all products
  getProducts: async () => {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      set({ products: data.data || [] });
    } catch (error) {
      console.error("Failed to fetch products:", error);
    }
  },

  // Delete a product by ID
  deleteProduct: async (id) => {
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (!data.success) {
        return {
          success: false,
          message: data.message || "Failed to delete product",
        };
      }

      // Remove product from state
      set((state) => ({
        products: state.products.filter((product) => product._id !== id),
      }));

      return {
        success: true,
        message: data.message || "Product deleted successfully",
      };
    } catch (error) {
      return {
        success: false,
        message: error.message || "Something went wrong",
      };
    }
  },
}));
