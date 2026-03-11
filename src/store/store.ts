import { create } from 'zustand'
interface IData {
    id: number,
    age: number,
    name: string,
    status: boolean
}
interface ITodo {
    data: IData[],
    deleteUser: (id: number) => void,
    checkUser: (id: number) => void,
    addUser:(user:IData)=>void
    editUser:(user:IData)=>void

}

export  const useTodo = create<ITodo>((set) => ({
    data: [
        { id: 1, name: "John", age: 30, status: true },
        { id: 2, name: "Jane", age: 25, status: false },
        { id: 3, name: "Bob", age: 35, status: true },
        { id: 4, name: "Alice", age: 28, status: false },
        { id: 5, name: "Charlie", age: 32, status: true },
        { id: 6, name: "Diana", age: 27, status: false },
    ],
    deleteUser:(id:number)=>{
        set((state) => ({
            data: state.data.filter((user) => user.id !== id)
        }));
    },
    checkUser:(id:number)=>{
        set((state) => ({
            data: state.data.map((user) => user.id === id ? { ...user, status: !user.status } : user)
        }));
    },
    addUser:(user:IData)=>
        set((state) => ({
            data: [...state.data, user]
        })),
        editUser:(user:IData)=>{   
            set((state)=> ({data: state.data.map((u) => u.id === user.id ? user : u)})
        )}
}))