import { data } from "../../result.js"
import TopLeast from "../Topleast/Topleast.jsx"
import "./about.css"


import React from 'react'

function About() {
  return (
      <div className="about">
          
          <div className="aboutitem">
              <TopLeast
                  data={data}
                  title={"Top 5 Least Available Fertilizers"}
              />
          </div>
      
    </div>
  )
}

export default About
