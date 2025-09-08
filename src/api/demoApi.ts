type Todo = { id: number; title: string; done: boolean }


const allTodos: Todo[] = [
    {id: 1, title: 'Настроить проект', done: true},
    {id: 2, title: 'Сделать вход по email', done: false},
    {id: 3, title: 'Подключить OAuth', done: false},
    {id: 4, title: 'Добавить SSO', done: false},
]


export const delay = (ms: number, signal?: AbortSignal) => {

    return new Promise<void>((res) => {

        const id = setTimeout(() => {
            res()
        }, ms)


        if (signal) {
            signal.addEventListener('abort', () => {
                clearTimeout(id)
            })
        }


    })

}


export const fetchTodos = async (filterTodos: 'all' | "open" | 'done', signal?: AbortSignal) => {


    await delay(1000, signal)


    return filterTodos === 'open' ? allTodos.filter(todo => !todo.done) : filterTodos === 'done' ? allTodos.filter(todo => todo.done) : filterTodos === 'all' ? allTodos : null


}
