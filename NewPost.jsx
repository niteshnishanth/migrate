import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function NewPost() {
  return (
    <>
    <div className="container-fluid" style={{padding:'10px'}}>
        <div className="row">
            <div className="col-6">
                <div className="customcontainer">
                    <div className='row'>
                        <div className='col-12'>
                            <h5>New Post</h5>
                        </div>
                    </div>
                    <div className='row'>
                        <hr style={{height:'2px', backgroundColor:'black'}}/>
                    </div>
                    <div className='row'>
                        <form className="new-post-form">
                            <div className="mb-3">
                                <label className="form-label">Title</label>
                                <input type="text" className="form-control" />
                            </div>
                            <div className="row mb-3">
                                <div className="col-6">
                                <label className="form-label">Start Date</label>
                                <input type="date" className="form-control" />
                                </div>
                                <div className="col-6">
                                <label className="form-label">End Date</label>
                                <input type="date" className="form-control" />
                                </div>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Location</label>
                                <input type="text" className="form-control" />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Description</label>
                                <textarea className="form-control" rows="3"></textarea>
                            </div>
                        </form>
                    </div>
                </div>
            </div>                              
        </div>
    </div>
    </>
  )
}

export default NewPost