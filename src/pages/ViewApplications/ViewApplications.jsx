
import React from "react";
import {useLoaderData,  } from "react-router-dom";
import Swal from "sweetalert2";

const ViewApplications = () => {
  const applications = useLoaderData();


  const handleSatatusUpdate = (e, id) =>{
    console.log(e.target.value,id);
    const data = {
        status: e.target.value
    }
    fetch(`https://job-portal-server-liard-two.vercel.app/job-applications/${id}`,{
        method:'PATCH',
        headers:{
            'content-type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(data =>{
        console.log(data);
         if (data.modifiedCount) {
                            Swal.fire({
                              position: "top-end",
                              icon: "success",
                              title: "status has been added",
                              showConfirmButton: false,
                              timer: 1500,
                            });
                            
                          }
    })
}


  return (
    <div>
      <h2 className="text-3xl">Applications for jobs :{applications.length}</h2>
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th></th>
              <th>Email</th>
              <th>Status</th>
              <th>Update Status</th>
            </tr>
          </thead>
          <tbody>
            {/* row 1 */}

            {applications.map((app, index) => (
              <tr key={app._id}>
                <th>{index + 1}</th>
                <td>{app.applicant_email}</td>
                <td>Quality Control Specialist</td>
                <td>
                  <select
                  onChange={(e)=> handleSatatusUpdate(e, app._id)}
                  defaultValue={app.status || 'Change Status'}
                  className="select select-bordered select-xs w-full max-w-xs">
                    <option disabled >
                      Change Status
                    </option>
                    <option>UnderReview</option>
                    <option>Set InterView</option>
                    <option>Hired</option>
                    <option>Rejected</option>
                  </select>
                </td>
              </tr>
            ))}

            {/* row 2 */}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewApplications;
