import React from 'react'

function Footer() {
  return (
    <div className='w-full aspect-[1440/321] bg-[#d8d8d8] mb-[4vw] md:mb-[0vw] pb-[7vw] md:pb-[3vw] py-[2vw] md:py-[0vw] relative flex flex-col items-center  rounded-[4vw] md:rounded-[1vw]'>
        {/* Top button Section End */}
        <div className="absolute hidden md:block bg-white  top-0 left-0 w-[17.5%] aspect-[1312/217]  rounded-br-[1vw] 
          before:content-['']  before:absolute before:w-[1.5vw] before:h-[1.5vw] before:z-10 before:bg-[radial-gradient(circle_at_bottom_right,transparent_0%,_transparent_75%,_white_76%,_white_100%)] 
                    before:top-[0vw] before:-right-[1.5vw] before:mask-shape
                    after:content-[''] after:absolute after:w-[1.5vw] after:h-[1.5vw] after:z-10 after:bg-[radial-gradient(circle_at_bottom_right,transparent_0%,_transparent_75%,_white_76%,_white_100%)]
                    after:-bottom-[1.5vw] after:left-[0vw]
          ">
            <div className="w-[84%] aspect-[215/36]  ms-[9.5%] ">
            <p className='text-[1.45vw]'>Dan Dar Al Nahda Tr.</p></div>
          </div>
          {/* Top button Section end */}
          
        <div className="w-full h-[25%] "></div>
        <div id='3' className=" w-[91.2%] aspect-[215/36] flex flex-col md:flex-row ">
            {/* Left Side Section starting */}
            <div className="w-full md:w-[70.7%] aspect-[1059/217] mb-[5vw]  flex flex-col  items-center md:items-start md:justify-between   ">
                <div className="h-[32.5%] w-[85%]  md:w-[57.8%] mb-[6vw] md:mb-[2vw] ">
                    <h4 className=' text-[4.5vw] md:text-[2.2vw] font-semibold'>Join our newsletter and get 20% 
                        off your first purchase with us.</h4>
                </div>
                <div className="h-[11.7%] w-[37.8%] ">
                </div>
                <div className="md:h-[26.7%] w-[85%] md:w-[53.8%] bg-white rounded-[2.5vw] md:rounded-[1vw] flex justify-center items-center   ">
                    <form action="" className='flex justify-between items-center  w-[100%] h-[85%] shadow   '>
                        <input type="email" placeholder='Your Email Address' 
                        className='text-[4vw]   md:text-[1.4vw]  w-[85%] md:w-[74.5%] h-full p-[1vw]' />
                        <button className='text-[4.5vw]   md:text-[1.4vw] text-white w-[25.5%] h-full rounded-[2vw] md:rounded-[1vw] flex items-center justify-center m-1 bg-[#8345D8]'>Join</button>
                    </form>
                </div>
                <div className="h-[22.3%] w-[37.8%] "></div>
            </div>
            {/* Left section End */}
            <div className=""></div>
            {/* Right sec starting */}
            <div className="w-full md:w-[35.3%] flex justify-end items-center">
                <div className="w-[87.3%] h-full   flex justify-between">
                    <div className="w-[31%] flex flex-col">
                        <div className="h-[23.25%] ">
                            <h6 className='text-[5vw] md:text-[1.8vw] font-semibold'>Pages</h6>
                        </div>
                        <div className="h-[76.75%]  flex flex-col justify-between  ">
                            <div className="text-[3.5vw]  md:text-[1.4vw]"><a href="#">Home</a></div>
                            <div className="text-[3.5vw]  md:text-[1.4vw]"><a href="#">Shop</a></div>
                            <div className="text-[3.5vw]  md:text-[1.4vw]"><a href="#">Collections</a></div>
                            <div className="text-[3.5vw]  md:text-[1.4vw]"><a href="#">Blog</a></div>  
                        </div>
                    </div>
                    <div className="w-[54.5%]  flex flex-col">
                        <div className="h-[23.25%] ">
                            <h6 className='text-[5vw] md:text-[1.8vw] font-semibold'>Information</h6>
                        </div>
                        <div className="h-[76.75%]  flex flex-col justify-between">
                            <div className="text-[3.5vw]  md:text-[1.4vw]"><a href="#">Terms&Conditions</a></div>
                            <div className="text-[3.5vw]  md:text-[1.4vw]"><a href="#">Privacy policy</a></div>
                            <div className="text-[3.5vw]  md:text-[1.4vw]"><a href="#">Support</a></div>
                            <div className="text-[3.5vw]  md:text-[1.4vw]"><a href="#">404</a></div>  
                        </div>
                    </div>
                </div>
            </div>
            {/* Right sec End */}
        </div>
        <div className="h-[9.8%] mt-[5vw] md:mt-[2vw]  ">
                    <h6 className='text-[3.5vw] font-semibold md:text-[1.5vw] text-black/65'>Copyright <span className='font-semibold text-black'>Daralnahdatrading</span> <span className=''>©</span> 2024</h6>
                </div>
    </div>
  )
}

export default Footer