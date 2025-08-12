import { useState, useEffect } from "react";

export function usePostTittle(){
    const [post, setCount] = useState({});

    async function getPosts(){
        const reponse = await fetch("https://jsonplaceholder.typicode.com/todos/1")
        const json = await reponse.json();
        setCount(json);
    }


    useEffect(() => {
        getPosts();
    }, [])

    return post.title;
}

export function useFetch(url, retry){
    const [finalData, setFinalData] = useState({});
    const [loading, setLoading] = useState(true);
    console.log(url)

    async function getDetails(){
        setLoading(true);
        const response = await fetch(url)
        const json = await response.json();
        setFinalData(json);
        setLoading(false)
    }

    useEffect(() => {
        getDetails();
    }, [url]);


    useEffect(() => {
        setInterval(getDetails, retry*1000)
    }, [])

    return {finalData, loading};
}