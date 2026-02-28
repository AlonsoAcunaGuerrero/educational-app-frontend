import CookieManager from "../components/CookieManager";
import type { Course, ListOfCourses, UserResponse } from "../types/api";
import { getData } from "./fetchData";

export const getListOfCourses = async (token: string) => {

    let listOfCourses: ListOfCourses = [];

    await getData('http://localhost:8080/api/v1/course', {
        Authorization: token
    }).then((res) => {
        if(!res.error){
            listOfCourses = res.data as ListOfCourses;
        }
    })

    return listOfCourses;
}

export const getCourseByID = async (token: string, id: string) => {
    let course: Course | undefined;

    await getData(`http://localhost:8080/api/v1/course/${id}`, {
        Authorization: token
    }).then((res) => {
        if(!res.error){
            course = res.data as Course;
        }
    })
    
    return course || null;
}

export const getCourseParticipants = async (token: string, courseID: string) => {
    let participants: UserResponse[] = []
    
    await getData(`http://localhost:8080/api/v1/course/${courseID}/participants`, {
        Authorization: token
    }).then((res) => {
        if(!res.error){
            if (Array.isArray(res.data)){
                participants = res.data as UserResponse[];
            }
        }
    })

    return participants;
}