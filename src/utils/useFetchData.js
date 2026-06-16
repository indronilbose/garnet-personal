import { useState, useEffect, useCallback } from "react";
import { fetchAPI } from "../utils/fetch-api"; 
import { NEXT_PUBLIC_STRAPI_API_TOKEN } from "./api-helper";

const useFetchData = (endpoint, start = 0, limit = Number(process.env.NEXT_PUBLIC_PAGE_LIMIT)) => {
  const [data, setData] = useState([]);
  const [isLoading, setLoading] = useState(true);

  const fetchData = useCallback(async (start, limit) => {
    setLoading(true);
    try {
      const token = NEXT_PUBLIC_STRAPI_API_TOKEN;
      const urlParamsObject = {
        sort: { createdAt: "desc" },
        populate: "*",
        pagination: {
          start: start,
          limit: limit,
        },
      };
      const options = { headers: { Authorization: `Bearer ${token}` } };
      const responseData = await fetchAPI(endpoint, urlParamsObject, options);
      console.log("API response:", responseData); // Log the API response

      if (responseData?.data?.length > 0) {
        setData((prevData) => (start === 0 ? responseData.data : [...prevData, ...responseData.data]));
      } else {
        setData([]);
      }
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    fetchData(start, limit);
  }, [fetchData, start, limit]);

  return { data, isLoading, fetchData };
};

export default useFetchData;
