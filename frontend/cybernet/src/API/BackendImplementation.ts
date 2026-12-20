import api from './api'
import axios from "axios";
type UserRole = 'schoolboy' | 'student' | 'senior';

interface UserCreate {
    user_name: string
    role: UserRole
    rank: string
}

interface UserUpdate {
    user_name?: string
    role?: UserRole
    rank?: string
}

interface GameSessionCreate {
    user_id?: number
    game_mode: number
    level_id: number
    difficulty: number
    location: string
    result: number
    completion_time: string
    error_count: number
    score: number
    achievements: string
}

interface GameSessionUpdate {
    user_id?: number
    game_mode?: number
    level_id?: number
    difficulty?: number
    location?: string
    result?: number
    completion_time?: string
    error_count?: number
    score?: number
    achievements?: string
}

interface NotificationCreate {
    session_id?: number
    notification_type: number
    message: string
}

interface NotificationUpdate {
    session_id?: number
    notification_type?: number
    message?: number
}

interface ReportCreate {
    session_id?: number
    detailed_report: string
    recommendation: string
}

interface ReportUpdate {
    session_id?: number
    detailed_report?: string
    recommendation?: string
}

abstract class Table {
    abstract POST(endpoint: string, data: any): any;
    abstract GET(endpoint: string): any;
    abstract PATCH(endpoint: string, data: any): any;
    abstract DELETE(endpoint: string): any;



}

export class UserAPI extends Table {

    // JSON дата. Смотреть интерфейс выше. endpoint: /users
    async POST(endpoint: string = "/users/1", data: UserCreate) {
        try {
            const JSON = await api.post(endpoint, data);

        }
        catch (err)// если будет ошибка, код ошибки выводится в консоль.
        {
            if (axios.isAxiosError(err)) {
                console.log(err.response?.data?.message ?? err.message);

            }
            else {
                console.log("Непредвиденная ошибка");

            }
        }

    }

    // endpoint : /users/ или /users/id, если нужен определённый пользователь.
    // id вводить в строку, которая вводится в метод. Example: "/users/1".
    async GET(endpoint: string = "/users/") {
        try {
            const JSON = await api.get(endpoint);
            return JSON.data;
        }
        catch (err)// если будет ошибка, код ошибки выводится в консоль.
        {
            if (axios.isAxiosError(err)) {
                console.log(err.response?.data?.message ?? err.message);
                return "ERROR";
            }
            else {
                console.log("Непредвиденная ошибка");
                return "ERROR";
            }
        }


    }

    // endpoint: /users/id. Интерфейс указан свыше.
    async PATCH(endpoint: string = "/users/1", data: UserUpdate) {
        try {
            const JSON = await api.post(endpoint, data);

        }
        catch (err)// если будет ошибка, код ошибки выводится в консоль.
        {
            if (axios.isAxiosError(err)) {
                console.log(err.response?.data?.message ?? err.message);

            }
            else {
                console.log("Непредвиденная ошибка");

            }
        }
    }

    // endpoint: /users/id
    async DELETE(endpoint: string = "users/1") {
        try {
            const JSON = await api.delete(endpoint);
            console.log("Удаление произошло успешно.")
        }
        catch (err)// если будет ошибка, код ошибки выводится в консоль.
        {
            if (axios.isAxiosError(err)) {
                console.log(err.response?.data?.message ?? err.message);

            }
            else {
                console.log("Непредвиденная ошибка");

            }
        }
    }
}


export class GameSessionAPI extends Table {

    // endpoint: /sessions/.  JSON дата. Интерфейс указан свыше.
    async POST(endpoint: string = "/sessions/", data: GameSessionCreate) {
        try {
            const JSON = await api.post(endpoint, data);

        }
        catch (err)// если будет ошибка, код ошибки выводится в консоль.
        {
            if (axios.isAxiosError(err)) {
                console.log(err.response?.data?.message ?? err.message);

            }
            else {
                console.log("Непредвиденная ошибка");

            }
        }

    }

    // /sessions/ : выводит все сессии
    // /sessions/id : выводит конкретную сессию.
    // /sessions/?user_id=id : Выводит все сесси игрока с указанным  id. id - число.
    async GET(endpoint: string = "/sessions/") {
        try {
            const JSON = await api.get(endpoint);
            return JSON.data;
        }
        catch (err)// если будет ошибка, код ошибки выводится в консоль.
        {
            if (axios.isAxiosError(err)) {
                console.log(err.response?.data?.message ?? err.message);
                return "ERROR";
            }
            else {
                console.log("Непредвиденная ошибка");
                return "ERROR";
            }
        }


    }

    // endpoint: /sessions/id
    async PATCH(endpoint: string = "/sessions/1", data: GameSessionUpdate) {
        try {
            const JSON = await api.post(endpoint, data);

        }
        catch (err)// если будет ошибка, код ошибки выводится в консоль.
        {
            if (axios.isAxiosError(err)) {
                console.log(err.response?.data?.message ?? err.message);

            }
            else {
                console.log("Непредвиденная ошибка");

            }
        }
    }

    // endpoint: /sessions/id
    async DELETE(endpoint: string = "/sessions/1") {
        try {
            const JSON = await api.delete(endpoint);
            console.log("Удаление произошло успешно.")
        }
        catch (err)// если будет ошибка, код ошибки выводится в консоль.
        {
            if (axios.isAxiosError(err)) {
                console.log(err.response?.data?.message ?? err.message);

            }
            else {
                console.log("Непредвиденная ошибка");

            }
        }
    }

}

export class NotificationAPI extends Table {


    async POST(endpoint: string = "/notifications/", data: NotificationCreate) {
        try {
            const JSON = await api.post(endpoint, data);

        }
        catch (err)// если будет ошибка, код ошибки выводится в консоль.
        {
            if (axios.isAxiosError(err)) {
                console.log(err.response?.data?.message ?? err.message);

            }
            else {
                console.log("Непредвиденная ошибка");

            }
        }
    }
    // endpoint: /notifications/ : все уведомления
    // endpoint: /notifications/id : конкретное уведомление.
    // endpoint: notifications/?session_id=id : все уведомления из указанной сессии
    async GET(endpoint: string = "/notifications/") {
        try {
            const JSON = await api.get(endpoint);
            return JSON.data;
        }
        catch (err)// если будет ошибка, код ошибки выводится в консоль.
        {
            if (axios.isAxiosError(err)) {
                console.log(err.response?.data?.message ?? err.message);
                return "ERROR";
            }
            else {
                console.log("Непредвиденная ошибка");
                return "ERROR";
            }
        }
    }

    async PATCH(endpoint: string = "/notifications/1", data: NotificationUpdate) {
        try {
            const JSON = await api.post(endpoint, data);

        }
        catch (err)// если будет ошибка, код ошибки выводится в консоль.
        {
            if (axios.isAxiosError(err)) {
                console.log(err.response?.data?.message ?? err.message);

            }
            else {
                console.log("Непредвиденная ошибка");

            }
        }
    }

    async DELETE(endpoint: string = "/notifications/1") {
        try {
            const JSON = await api.delete(endpoint);
            console.log("Удаление произошло успешно.")
        }
        catch (err)// если будет ошибка, код ошибки выводится в консоль.
        {
            if (axios.isAxiosError(err)) {
                console.log(err.response?.data?.message ?? err.message);

            }
            else {
                console.log("Непредвиденная ошибка");

            }
        }
    }
}

export class ReportAPI extends Table {

    // endpoint: /reports/
    async POST(endpoint: string = "/reports/", data: ReportCreate) {
        try {
            const JSON = await api.post(endpoint, data);

        }
        catch (err)// если будет ошибка, код ошибки выводится в консоль.
        {
            if (axios.isAxiosError(err)) {
                console.log(err.response?.data?.message ?? err.message);

            }
            else {
                console.log("Непредвиденная ошибка");

            }
        }
    }

    // endpoint: /reports/
    // endpoint: /reports/id
    async GET(endpoint: string = "/reports/") {
        try {
            const JSON = await api.get(endpoint);
            return JSON.data;
        }
        catch (err)// если будет ошибка, код ошибки выводится в консоль.
        {
            if (axios.isAxiosError(err)) {
                console.log(err.response?.data?.message ?? err.message);
                return "ERROR";
            }
            else {
                console.log("Непредвиденная ошибка");
                return "ERROR";
            }
        }
    }

    async PATCH(endpoint: string = "/reports/1", data: ReportUpdate) {
        try {
            const JSON = await api.post(endpoint, data);

        }
        catch (err)// если будет ошибка, код ошибки выводится в консоль.
        {
            if (axios.isAxiosError(err)) {
                console.log(err.response?.data?.message ?? err.message);

            }
            else {
                console.log("Непредвиденная ошибка");

            }
        }
    }

    async DELETE(endpoint: string = "/reports/1") {
        try {
            const JSON = await api.delete(endpoint);
            console.log("Удаление произошло успешно.")
        }
        catch (err)// если будет ошибка, код ошибки выводится в консоль.
        {
            if (axios.isAxiosError(err)) {
                console.log(err.response?.data?.message ?? err.message);

            }
            else {
                console.log("Непредвиденная ошибка");

            }
        }
    }
}