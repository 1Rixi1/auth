import React, {type ChangeEvent, useState} from 'react';
import {fetchTodos} from "../../api/demoApi.ts";
import {useQuery} from "@tanstack/react-query";

export const GetTodos = () => {


    const [filter, setFilter] = useState<'all' | 'open' | 'done'>('all')


    const {data, isPending, isFetching, isLoading, isRefetching} = useQuery({
        queryKey: ['todos', {filter}],
        queryFn: ({queryKey, signal}) => {

            const [, paramFilter] = queryKey as ['todos', { filter: 'all' | 'open' | 'done' }]

            return fetchTodos(paramFilter.filter, signal)
        },

        staleTime: 0,
        gcTime: 5 * 60000,
        placeholderData: prev => prev

    })

    const onChangeOption = (e: ChangeEvent<HTMLSelectElement>) => {
        setFilter(e.target.value as 'all' | 'open' | 'done')
    }


    return (
        <div>

            {isRefetching ? (
                <h2>isRefetching !!!</h2>
            ) : null}

            <label>
                <select onChange={onChangeOption}>
                    <option value="all">All</option>
                    <option value="open">Open</option>
                    <option value="done">Done</option>
                </select>
            </label>

            <ul>
                {
                    data?.map(todo => {
                        return (
                            <li key={todo.id}>
                                {todo.title}
                                <span>{todo.done ? "✅" : "⏳"}</span>
                            </li>
                        )
                    })
                }
            </ul>

            {/*{isFetching ? (*/}
            {/*    <h1>Loading ... </h1>*/}
            {/*) : (<ul>*/}
            {/*    {data?.map(todo => {*/}
            {/*        return (*/}
            {/*            <li key={todo.id}>*/}
            {/*                {todo.title}*/}
            {/*                <span>{todo.done ? "✅" : "⏳"}</span>*/}
            {/*            </li>*/}
            {/*        )*/}
            {/*    })}*/}
            {/*</ul>)}*/}
        </div>
    );
};

