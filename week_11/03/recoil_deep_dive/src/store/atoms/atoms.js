import {atom, selector} from "recoil"

export const notifications = atom({
    key: "atomNetwork",
    value: selector({
        key: "networkAtomSelector",
        get: async () => {
            const res = await axios.get("https:nhbshb.com")
            return res.json
        }
    })
})

export const totalNotificationSelector = selector({
    key: "totalnotificationselector",
    get: ({get}) => {
        const allNotifications = get(notifications);
        return allNotifications.network + allNotifications.jobs + 
        allNotifications.messaging + allNotifications.notifications
    }
})