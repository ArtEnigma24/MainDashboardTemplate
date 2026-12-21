export interface UsersCred {
    employeeName: string;
    storedEmpID: string;
    _id: string;
    emptyModules: string[];
    authorizedEmp: string[];
}

export const useAuth = () => {
        const storedCred = localStorage.getItem("usersCred");
        const usersCred: UsersCred | null = storedCred ? JSON.parse(storedCred) : null;
        return {usersCred};
}