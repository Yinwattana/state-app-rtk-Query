import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

//hide real url from brower
export const fakeStoreApi = createApi({
    reducerPath: "productApi",
    baseQuery: fetchBaseQuery({
        baseUrl: "/api"
    }),

    tagTypes: ['products'],
    endpoints: () => ({})
})