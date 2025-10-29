import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

type Resposta = {
  orderId: string
}
type PurchasePayload = {
  products: [
    {
      id: number
      price: number
    }
  ]
  delivery: {
    receiver: string
    address: {
      description: string
      city: string
      zipCode: string
      number: number
      complement?: string
    }
  }
  payment: {
    card: {
      name: string
      number: string
      code: number
      expires: {
        month: number
        year: number
      }
    }
  }
}

const api = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api-ebac.vercel.app/api/efood/restaurantes'
  }),
  endpoints: (builder) => ({
    getRestaurantSelected: builder.query<Restaurant, string>({
      query: (id) => `/${id}`  // apenas o ID
    }),
    getRestaurants: builder.query<Restaurant[], void>({
      query: () => ''  // já aponta para /restaurantes
    }),
    purchase: builder.mutation<Resposta, PurchasePayload>({
      query: (body) => ({
        url: '../checkout',  // se a rota de checkout não mudou, use caminho relativo correto
        method: 'POST',
        body
      })
    })
  })
})

export default api
export const {
  useGetRestaurantsQuery,
  useGetRestaurantSelectedQuery,
  usePurchaseMutation
} = api