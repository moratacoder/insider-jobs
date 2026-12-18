// import { createContext, useEffect, useState } from "react";
// // import { jobsData } from "../assets/assets";
// import { toast,  } from "react-toastify";
// import axios from "axios";
// import {getToken, useAuth, useUser} from '@clerk/react'
// import { jobsData } from "../assets/assets";


 


//  export const AppContext = createContext()

//  export const AppContextProvider = (props)=>{

//         const backendUrl = import.meta.env.VITE_BACKEND_URL

//         const {user} = useUser()

//         const {getToken} = useAuth()

//         const [searchFilter, setSearchFilter]  = useState({
//                 title:'',
//                 location:''   
//         })

//         const [isSearched, setIsSearched] = useState(false)

//         const [jobs, setJobs ] = useState([])

//         const [showRecruiterLogin, setShowRecruiterLogin] = useState(false)

//         const [companyToken , setCompanyToken] =useState(null)
//         const [companyData , setCompanyData] =useState(null)
        
//         const [userData, setUserData] = useState(null)
//         const [userApplications, setUserApplication] = useState([])



//         //function to fetch jobs
//         const fetchJobs  = async ()=>{   
//                 try {

//                   const {data} = await axios.get(backendUrl+'/api/jobs')      

//                   if(data.success){
//                         setJobs(data.jobs)
//                         console.log(data.jobs)
//                   }else{
//                         toast.error(data.message)
//                   }
                        
//                 } catch (error) {
//                         toast.error(error.message)
//                 }
//         //     setJobs(jobsData) 
//         }

//         // function to fetch company data
//         const fetchCompanyData = async () =>{
//                 try {
//                   const{data} = await axios.get(backendUrl+'/api/company/company',{headers:{token:companyToken}})      

//                   if(data.success){
//                      setCompanyData(data.company)   
//                      console.log(data)
//                   }else{
//                         toast.error(data.message)
//                   }
                        
//                 } catch (error) {
//                    toast.error(error.message)     
//                 }
//         }

//         //function to fetch user data
//         const fetchUserData = async () =>{
//                 try {
//                         const token = await getToken();

//                         const {data} = await axios.get(backendUrl+`/api/users/user`,
//                                 {headers:{Authorization: `Bearer ${token}`}}
//                         )

//                         if(data.success){
//                                 setUserData(data.user)
//                         }else{
//                                 toast.error(data.message)
//                         }
                        
                        
//                 } catch (error) {
//                         toast.error(error.message)
//                 }
//         }

//         //Function to fetch user's applied applications data
// const fetchUserApplications = async ()=>{
//         try {
//                 const token = await getToken()

//                 const {data} = await axios.get(backendUrl+'/api/users/applications',
//                         {headers:{Authorization:`Bearer ${token}`}}                        
//                 )
//                 if(data.success){
//                         setUserApplication(data.applications)
//                 }else{
//                         toast.error(data.message)
//                 }
//         } catch (error) {
//                 toast.error(error.message)
//         }
// }

//         useEffect(()=>{
//                 fetchJobs()

//                 const storedCompanyToken = localStorage.getItem('companyToken')

//                 if(storedCompanyToken){
//                         setCompanyToken(storedCompanyToken)
//                 }
//         },[])

//         useEffect(()=>{
//                 if(companyToken){
//                         fetchCompanyData()
//                 }
//         } ,[companyToken])

//         useEffect(()=>{
//                 if(user){
//                         fetchUserData()
//                         fetchUserApplications(0)
//                 }
//         } ,[user])

//     const value = {
//         setSearchFilter, searchFilter,
//         isSearched, setIsSearched,
//         jobs ,setJobs,
//         showRecruiterLogin,setShowRecruiterLogin,
//         companyToken,setCompanyToken,
//         companyData,setCompanyData,
//         backendUrl,
//         userData, setUserData,
//         userApplications,setUserApplication,
//         fetchUserData,
//         fetchUserApplications,
//     }

//     return ( 
//     <AppContext.Provider value={value}>
//             {props.children}
//     </AppContext.Provider>

//     )
//  }

import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { useAuth, useUser } from "@clerk/react";

export const AppContext = createContext();

export const AppContextProvider = (props) => {
  const baseUrl = (import.meta.env.VITE_BACKEND_URL || "").replace(/\/$/, "");

  const { user } = useUser();
  const { getToken } = useAuth();

  const [searchFilter, setSearchFilter] = useState({
    title: "",
    location: "",
  });

  const [isSearched, setIsSearched] = useState(false);
  const [jobs, setJobs] = useState([]);

  const [showRecruiterLogin, setShowRecruiterLogin] = useState(false);
  const [companyToken, setCompanyToken] = useState(null);
  const [companyData, setCompanyData] = useState(null);

  const [userData, setUserData] = useState(null);
  const [userApplications, setUserApplications] = useState([]);

  const fetchJobs = async () => {
    try {
      const { data } = await axios.get(`${baseUrl}/api/jobs`);

      if (data.success) {
        setJobs(data.jobs);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const fetchCompanyData = async () => {
    try {
      const { data } = await axios.get(`${baseUrl}/api/company/company`, {
        headers: { token: companyToken },
      });

      if (data.success) {
        setCompanyData(data.company);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const fetchUserData = async () => {
    try {
      const token = await getToken();

      const { data } = await axios.get(`${baseUrl}/api/users/user`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        setUserData(data.user);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const fetchUserApplications = async () => {
    try {
      const token = await getToken();

      const { data } = await axios.get(`${baseUrl}/api/users/applications`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        setUserApplications(data.applications);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    fetchJobs();

    const storedCompanyToken = localStorage.getItem("companyToken");
    if (storedCompanyToken) {
      setCompanyToken(storedCompanyToken);
    }
  }, []);

  useEffect(() => {
    if (companyToken) {
      fetchCompanyData();
    }
  }, [companyToken]);

  useEffect(() => {
    if (user) {
      fetchUserData();
      fetchUserApplications();
    } else {
      setUserData(null);
      setUserApplications([]);
    }
  }, [user]);

  const value = {
    setSearchFilter,
    searchFilter,
    isSearched,
    setIsSearched,
    jobs,
    setJobs,
    showRecruiterLogin,
    setShowRecruiterLogin,
    companyToken,
    setCompanyToken,
    companyData,
    setCompanyData,
    backendUrl: baseUrl,
    userData,
    setUserData,
    userApplications,
    setUserApplications,
    fetchUserData,
    fetchUserApplications,
  };

  return (
    <AppContext.Provider value={value}>
      {props.children}
    </AppContext.Provider>
  );
};