export const API_URL: string = 'http://localhost:8080/api/v1';

export interface APIResponse {
    statusCode: number;
    message: string;
    time: Date;
}

export interface UserResponse {
    fullName: String;
	birthdate: Date;
	email: String;
	role: UserRole;
}

export interface User {
    idUser: number,
    fullName: string,
    dni: string,
    birthdate: Date,
    email: string,
    photo: string | null,
    role: UserRole
}

export interface UserRole {
    idUserRole: number,
    name: string
}

export interface Signature {
    idSignature: number,
    name: string
}

export interface Course {
    idCourse: string,
    logo: string,
    name: string,
    struct: {
        other: object,
        description: string
    },
    signature: Signature
}

export interface Activity {
    idActivity: string,
    title: string,
    information: {
        description: string
    },
    course: Course,
    creationDate: Date,
    openDate: Date,
    closeDate: Date,
}

export type ListOfSignatures = Signature[]
export type ListOfCourses = Course[]
export type ListOfActivities = Activity[]