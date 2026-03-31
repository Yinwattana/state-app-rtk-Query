import { ProductResponse } from "@/lip/types/products";
import { fakeStoreApi } from "../api/api";
import { get } from "http";
import { use } from "react";

export  const productApi = fakeStoreApi.injectEndpoints({
    endpoints: (builder) => ({
        getProducts: builder.query<ProductResponse[], void>({
            query: () => "products"
        }),
        getProductById: builder.query<ProductResponse, number>({
            query: (id) => `/products/${id}`,
            providesTags:['products']
        }),
        addProduct: builder.mutation({
            query: (product) => ({
                url: "/products",
                method: "POST",
                body: product
            }),
            invalidatesTags: ['products']
        })
    })
})

// export hooks for UI (client components)
export const {
    useGetProductsQuery,
    useGetProductByIdQuery,
    useAddProductMutation
} = productApi