import React from 'react'
import { useNavigate,Router, Routes,Route } from 'react-router-dom'
function PublicPostings() {
    const navigate = useNavigate();
    const handlePostNew = () => {
        navigate('/newpost');
    }
  return (
    <>
    <div className="container-fluid">
        <div className="row">
            <div className="col-6">
                <div className="customcontainer">
                    <div className='row'>
                        <div className='col-6'>
                            <h5>Public Postings</h5>
                        </div>
                        <div className='col-6 text-end'>
                            <button className='btn btn-primary btn-sm' style={{paddingBottom:'2px'}} onClick={handlePostNew}>post new</button>
                            </div>  
                    </div>
                    <div className='row'>
                        <hr style={{height:'2px', backgroundColor:'black'}}/>
                    </div>
                    <div className='row'>
                        <h6>Events
                            <hr style={{height:'2px', backgroundColor:'black'}}/>
                        </h6>
                    </div>
                    <div className='row'>
                        <ul className="nav nav-tabs">
                            <li className="nav-item">
                                <a className="nav-link active" data-bs-toggle="tab" href="#upcoming">Upcoming</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" data-bs-toggle="tab" href="#completed">Completed</a>
                            </li>
                        </ul>
                        <div id="eventsContent" className='tab-content'>
                            <div id="upcoming" className='tab-pane fade show active'>
                            <br />
                            <div className='row'>
                               <div className='col-6 post'>
                                    <div className='row'>
                                        <div className='col-4'>
                                            <img src="https://placehold.co/130x90/cccccc/969696.png?font=cabin" alt="Event" className="img-fluid" />
                                        </div>
                                        <div className='col-8'>
                                            <p>Event Title 1</p>
                                            <p>Date: 2023-10-01</p>
                                            <p>Location: City A</p>
                                        </div>
                                    </div>
                                </div> 
                                <div className='col-6 post'>
                                    <div className='row'>
                                        <div className='col-4'>
                                            <img src="https://placehold.co/130x90/cccccc/969696.png?font=cabin" alt="Event" className="img-fluid" />
                                        </div>
                                        <div className='col-8'>
                                            <p>Event Title 2</p>
                                            <p>Date: 2023-10-01</p>
                                            <p>Location: City A</p>
                                        </div>
                                    </div>
                                </div>       
                            </div>
                            <div className='row'>
                                <hr style={{height:'1px', backgroundColor:'black'}}/>
                            </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default PublicPostings