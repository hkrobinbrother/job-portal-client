
import React from "react";
import { Navigate, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import useAuth from "../../Hooks/UseAuth";



const AddJob = () => {

  const {user}  = useAuth()
   const navigate = useNavigate();


    const handleAddJob = e =>{
        e.preventDefault();

        const formData = new FormData(e.target);
        // console.log(formData.entries())
        const initialData = Object.fromEntries(formData.entries());
        console.log(initialData);
        const {min,max,currency, ...newJob}  = initialData 
        console.log(min,max,currency,newJob);
        newJob.salaryRange = {min,max,currency};
        newJob.requirements =  newJob.requirements.split('\n')
        newJob.responsibilities = newJob.responsibilities.split('\n')
        console.log(newJob);

        fetch("https://job-portal-server-liard-two.vercel.app/jobs",{
          method:'POST',
          headers:{
            'content-type' : 'application/json'
          },
          body: JSON.stringify(newJob)
        })
        .then(res => res.json())
        .then(data => {
          if (data.insertedId) {
                    Swal.fire({
                      position: "top-end",
                      icon: "success",
                      title: "Job has been added",
                      showConfirmButton: false,
                      timer: 1500,
                    });
                    navigate('/myPostedJobs')
                  }
        })
    }
  return (
    <div>
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
            <form onSubmit={handleAddJob} className="card-body ">
              <h2 className="text-3xl items-center flex justify-center">
                Post a new job:
              </h2>
              {/* job title */}
              <div className="form-control ">
                <label className="label">
                  <span className="label-text">Job Title</span>
                </label>
                <input
                  type="text"
                  placeholder="Job Title"
                  name="title"
                  className="input input-bordered"
                  required
                />
              </div>
              {/* job location */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Job Location</span>
                </label>
                <input
                  type="text"
                  name="location"
                  placeholder="job location"
                  className="input input-bordered"
                  required
                />
                
              </div>
              {/* job type */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Job Type</span>
                </label>
                <select defaultValue='Pick a job type' className="select select-ghost bg-blue-200 mt-2 w-full max-w-xs">
                  <option disabled >
                    Pick a job type
                  </option>
                  <option>Full-time</option>
                  <option>Intern</option>
                  <option>Part-time</option>
                </select>
              </div>
              {/* job category */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Job Field</span>
                </label>
                <select defaultValue='Pick a job Category' className="select select-ghost bg-blue-200 mt-2 w-full max-w-xs">
                  <option disabled >
                    Pick a job Category
                  </option>
                  <option>Engineering</option>
                  <option>Marketing</option>
                  <option>Finance</option>
                  <option>Training</option>
                </select>
              </div>
              {/* salary range */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4 items-end">
                <div className="form-control">
                <label className="label">
                  <span className="label-text">Salary Range</span>
                </label>
                <input
                  type="text"
                  name="max"
                  placeholder="max"
                  className="input input-bordered"
                  required
                />
                
              </div>
                <div className="form-control ">
                <label className="label">
                  
                </label>
                <input
                  type="text"
                  name="min"
                  placeholder="min"
                  className="input input-bordered"
                  required
                />
                
              </div>
               <div className="form-control ">
                <label className="label">
                  
                </label>
                <select defaultValue='Currency' name="currency" className="select select-ghost bg-blue-200  w-full max-w-xs">
                  <option disabled >
                    Currency
                  </option>
                  <option>BDT</option>
                  <option>USD</option>
                  <option>IND</option>
                </select>
              </div>
              </div>
              {/* job description */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Job Description</span>
                </label>
                
                <textarea className="textarea textarea-bordered" placeholder="Job Description"name="description" ></textarea>
              </div>
              {/* company name */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Company Name</span>
                </label>
                <input
                  type="text"
                  name="company"
                  placeholder=" Company name"
                  className="input input-bordered"
                  required
                />
                </div>
                {/* requirements */}
                <div className="form-control">
                <label className="label">
                  <span className="label-text">Job Requirements</span>
                </label>
                <textarea className="textarea textarea-bordered"
                 placeholder="Put each requirements in a new line" name="requirements"></textarea>
                
                </div>
                {/* responsibilities */}
                <div className="form-control">
                <label className="label">
                  <span className="label-text">Job Responsibilities</span>
                </label>
                <textarea className="textarea textarea-bordered" placeholder="Write each responsibilities in a new line" name="responsibilities"></textarea>
                
                </div>
                {/* hR NAME */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text">HR Name</span>
                </label>
                <input
                  type="text"
                  name="hr_name"
                  placeholder=" hr name"
                  className="input input-bordered"
                  required
                />
                </div>
                {/* application dei */}
               
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Deadline</span>
                </label>
                <input
                  type="date"
                  name="applicationDeadline"
                  placeholder=" Deadline"
                  className="input input-bordered"
                  required
                />
                </div>
                {/* hR email */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text">HR Email</span>
                </label>
                <input
                  type="text"
                  defaultValue={user?.email}
                  name="hr_email"
                  placeholder=" hr email"
                  className="input input-bordered"
                  required
                />
                </div>
                {/* company logo */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Company Logo URL</span>
                </label>
                <input
                  type="text"
                  name="company_logo"
                  placeholder=" Company Logo URL"
                  className="input input-bordered"
                  required
                />
                </div>
              {/* submit button */}
              <div className="form-control mt-6">
                <button className="btn btn-primary">Submit</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddJob;
