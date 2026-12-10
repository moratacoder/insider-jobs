import express from 'express';
import upload from "../config/multer.js"
import {
  registerCompany,
  loginCompany,
  getCompanyData,
  postJob,
  getCompanyJobApplicants,
  getCompanyPostedJobs,
  changeJobApplicationsStatus,
  changeVisibility
} from '../controllers/companyController.js'
import { protectCompany } from '../middleware/authMiddleware.js';


const router = express.Router();

//register company
router.post('/register',upload.single('image'), registerCompany)

upload
//company login
router.post('/login',protectCompany, loginCompany)

//post a job
router.post('/post-job', protectCompany, postJob)

//getcompany data 
router.get('/company',protectCompany, getCompanyData)

//Get Application data of company
router.get('/applicants', getCompanyJobApplicants)

//get company job list
router.get('/list-jobs',protectCompany, getCompanyPostedJobs)

//change application status
router.post('/change-status',protectCompany, changeJobApplicationsStatus)

//change application visibility


export default router;
router.post('/change-visibility',protectCompany, changeVisibility)

