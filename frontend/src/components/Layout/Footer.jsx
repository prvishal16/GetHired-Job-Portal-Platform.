import React, { useContext } from 'react'
import { Context } from "../../main"
import { Link } from "react-router-dom"
import { FaGithub, FaLinkedin } from "react-icons/fa"

function Footer() {
  const { isAuthorized } = useContext(Context)
  return (
    <footer className={isAuthorized ? "footerShow" : "footerHide"}>
      <div>&copy; 2026 P R Vishal - GetHired - Job Portal Platform. All rights reserved.</div>
      <div>
        <Link to={'https://github.com/prvishal16'} target='_blank' rel='noreferrer' style={{ color: '#000' }}>
          <FaGithub />
        </Link>
        <Link to={'https://www.linkedin.com/in/prvishal16/'} target='_blank' rel='noreferrer' style={{ color: '#000' }}>
          <FaLinkedin />
        </Link>
      </div>
    </footer>
  )
}

export default Footer
