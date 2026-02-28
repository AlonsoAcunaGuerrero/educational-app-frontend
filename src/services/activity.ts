import { API_URL, type APIResponse, type Activity, type ListOfActivities } from "../types/api";
import { getData } from "./fetchData";

export const getListOfActivities = async (token: string) => {
    let listOfActivities: ListOfActivities = [];

    await getData(`${API_URL}/activity/all`, {
        Authorization: token
    }).then((res) => {
        if(!res.error) {
            if(Array.isArray(res.data)){
                // res.data?.map((actData) => {
                //     listOfActivities.add
                // })

                listOfActivities = res.data as ListOfActivities;

                // listOfActivities = res.data?.filter((act) => {
                //     let activity: Activity = {
                //         idActivity: act?.idActivity,
                //         title: act?.title,
                //         information: act?.information,
                //         course: act?.course,
                //         creationDate: new Date(act?.creationDate),
                //         openDate: new Date(act?.openDate),
                //         closeDate: new Date(act?.closeDate),
                //     }
                    
                //     return activity;
                // })

                listOfActivities.map((activity) => {
                    activity.creationDate = new Date(activity.creationDate);
                    activity.openDate = new Date(activity.openDate);
                    activity.closeDate = new Date(activity.closeDate);
                })

            }
        }        
    })

    return listOfActivities;
}

export const getListOfActivitiesByCourse = async (token: string, courseID: string) => {
    let listOfActivities: ListOfActivities = [];
    
    await getData(`${API_URL}/activity/all/course/${courseID}`, {
        Authorization: token
    }).then((res) => {
        if(!res.error){
            listOfActivities = res.data as ListOfActivities;
        }        
    })

    return listOfActivities;
}

export const getActivityByID = async (token: string, activityID: string) => {
    let activity: Activity | undefined;

    await getData(`${API_URL}/activity/${activityID}`, {
        Authorization: token
    }).then((res) => {
        if(!res.error){
            activity = {
                idActivity: res?.data?.idActivity,
                title: res?.data?.title,
                information: res?.data?.information,
                creationDate: new Date(res?.data?.creationDate),
                openDate: new Date(res?.data?.openDate),
                closeDate: new Date(res?.data?.closeDate),
                course: res?.data?.course
            }
        }
    })

    return activity || null;
}