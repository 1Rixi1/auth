import {QueryClient} from "@tanstack/react-query";


export const query = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 1,
            refetchOnWindowFocus: false,
            gcTime: 5 * 60000,
            staleTime: 0
        },
        mutations: {
            retry: 0
        }
    }

})
