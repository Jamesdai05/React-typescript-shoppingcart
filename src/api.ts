import axios from "axios";
import { type CartItemType } from "./App";

const url="https://fakestoreapi.com/products"

export const getProducts = async (): Promise<CartItemType[]> => {
    try {
        const response = await axios.get<CartItemType[]>(url, {
            headers: {
                types: "application/json",
            },
        });
        console.log(response.data);
        return response.data
    } catch (err) {
        console.error("Failed to fetch data!", err);
        return [];
    }
};