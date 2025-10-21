import React from 'react'

import Script from 'dangerous-html/react'

import './navigation.css'

const Navigation = (props) => {
  return (
    <div className="navigation-container1">
      <div className="navigation-container2">
        <div className="navigation-container3">
          <Script
            html={`<style>
@media (prefers-reduced-motion: reduce) {
.navigation, .navigation__logo, .navigation__link, .navigation__toggle, .navigation__menu, .navigation__actions, .navigation__overlay {
  transition: none;
}
}
</style>`}
          ></Script>
        </div>
      </div>
      <div className="navigation-container4">
        <div className="navigation-container5">
          <Script
            html={`<script defer data-name="navigation">
(function(){
  const navigationToggle = document.getElementById("navigationToggle")
  const navigationMenu = document.getElementById("navigationMenu")
  const navigationOverlay = document.getElementById("navigationOverlay")
  const navigation = document.getElementById("mainNavigation")

  if (navigationToggle && navigationMenu && navigationOverlay) {
    const navigationActions = navigation.querySelector(".navigation__actions")

    const closeMenu = () => {
      navigationToggle.setAttribute("aria-expanded", "false")
      navigationMenu.classList.remove("navigation__menu--active")
      navigationOverlay.classList.remove("navigation__overlay--active")
      if (navigationActions) {
        navigationActions.classList.remove("navigation__actions--active")
      }
      document.body.style.overflow = ""
    }

    const openMenu = () => {
      navigationToggle.setAttribute("aria-expanded", "true")
      navigationMenu.classList.add("navigation__menu--active")
      navigationOverlay.classList.add("navigation__overlay--active")
      if (navigationActions) {
        navigationActions.classList.add("navigation__actions--active")
      }
      document.body.style.overflow = "hidden"
    }

    navigationToggle.addEventListener("click", () => {
      const isExpanded =
        navigationToggle.getAttribute("aria-expanded") === "true"
      if (isExpanded) {
        closeMenu()
      } else {
        openMenu()
      }
    })

    navigationOverlay.addEventListener("click", closeMenu)

    const menuLinks = navigationMenu.querySelectorAll(".navigation__link")
    menuLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 991) {
          closeMenu()
        }
      })
    })

    window.addEventListener("resize", () => {
      if (window.innerWidth > 991) {
        closeMenu()
      }
    })

    let lastScroll = 0
    const scrollThreshold = 100

    window.addEventListener("scroll", () => {
      const currentScroll = window.pageYOffset

      if (currentScroll > scrollThreshold) {
        navigation.style.boxShadow = "var(--shadow-level-2)"
      } else {
        navigation.style.boxShadow = "none"
      }

      lastScroll = currentScroll
    })
  }
})()
</script>`}
          ></Script>
        </div>
      </div>
      <nav id="mainNavigation" dir="rtl" className="navigation">
        <div className="navigation__container">
          <div className="navigation__wrapper">
            <a href="#">
              <div
                aria-label="قراردادساز - صفحه اصلی"
                className="navigation__logo"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="navigation__logo-icon"
                >
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
                  ></path>
                </svg>
                <span className="navigation__logo-text">قراردادساز</span>
              </div>
            </a>
            <ul id="navigationMenu" className="navigation__menu">
              <li className="navigation__item">
                <a href="#features">
                  <div className="navigation__link">
                    <span>امکانات</span>
                  </div>
                </a>
              </li>
              <li className="navigation__item">
                <a href="#pricing">
                  <div className="navigation__link">
                    <span>قیمت‌ها</span>
                  </div>
                </a>
              </li>
              <li className="navigation__item">
                <a href="#about">
                  <div className="navigation__link">
                    <span>درباره ما</span>
                  </div>
                </a>
              </li>
              <li className="navigation__item">
                <a href="#contact">
                  <div className="navigation__link">
                    <span>تماس با ما</span>
                  </div>
                </a>
              </li>
            </ul>
            <div className="navigation__actions">
              <a href="#login">
                <div className="navigation__action-link">
                  <span>ورود</span>
                </div>
              </a>
              <button className="btn btn-primary btn-sm">ثبت نام رایگان</button>
            </div>
            <button
              id="navigationToggle"
              aria-label="منوی ناوبری"
              aria-expanded="false"
              aria-controls="navigationMenu"
              className="navigation__toggle"
            >
              <span
                aria-hidden="true"
                className="navigation-navigationtoggle-icon1"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 5h16M4 12h16M4 19h16"
                  ></path>
                </svg>
              </span>
              <span
                aria-hidden="true"
                className="navigation-navigationtoggle-icon2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M18 6L6 18M6 6l12 12"
                  ></path>
                </svg>
              </span>
            </button>
          </div>
        </div>
        <div id="navigationOverlay" className="navigation__overlay"></div>
      </nav>
    </div>
  )
}

export default Navigation
