import { atom, atomFamily } from "recoil";

export const todosAtomFamily = atomFamily({
    key: "todosAtomFamily",
    dafault: id => {
        return  TODOS.find(x => x.id == id)
    },
});

const todoAtom = atom({
    key: "todoAtom",
    default: 1
})