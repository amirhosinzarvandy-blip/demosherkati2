import React from 'react'

import Script from 'dangerous-html/react'
import { Helmet } from 'react-helmet'

import Navigation from '../components/navigation'
import Footer from '../components/footer'
import './home.css'

const Home = (props) => {
  return (
    <div className="home-container10">
      <Helmet>
        <title>Dear Alarmed Goldfish</title>
        <meta property="og:title" content="Dear Alarmed Goldfish" />
      </Helmet>
      <Navigation></Navigation>
      <div className="home-container11">
        <div className="home-container12">
          <Script
            html={`<style>
        @keyframes slideInRight {from {opacity: 0;
transform: translateX(-30px);}
to {opacity: 1;
transform: translateX(0);}}@keyframes slideInLeft {from {opacity: 0;
transform: translateX(30px);}
to {opacity: 1;
transform: translateX(0);}}@keyframes fadeInUp {to {opacity: 1;
transform: translateY(0);}}
        </style> `}
          ></Script>
        </div>
      </div>
      <div className="home-container13">
        <div className="home-container14">
          <Script
            html={`<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
html {
  direction: rtl;
  scroll-behavior: smooth;
}
body {
  font-family: var(--font-family-body);
  background: var(--color-surface);
  color: var(--color-on-surface);
  line-height: var(--line-height-body);
  overflow-x: hidden;
}
@media (prefers-reduced-motion: reduce) {
*, *::before, *::after {
  animation-duration: 0.01ms !important;
  animation-iteration-count: 1 !important;
  transition-duration: 0.01ms !important;
}
}
</style>`}
          ></Script>
        </div>
      </div>
      <div className="home-container15">
        <div className="home-container16">
          <Script
            html={`<script defer data-name="homepage-interaction">
(function(){
  // Hero CTA - Toggle signup form
  const heroCTA = document.getElementById("hero-cta")
  const signupSection = document.getElementById("signup-form-section")

  if (heroCTA && signupSection) {
    heroCTA.addEventListener("click", function () {
      const isExpanded = heroCTA.getAttribute("aria-expanded") === "true"
      heroCTA.setAttribute("aria-expanded", !isExpanded)
      signupSection.setAttribute("aria-hidden", isExpanded)

      if (!isExpanded) {
        signupSection.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    })
  }

  // Signup Form Submission
  const signupForm = document.getElementById("signup-form")
  const onboardingPreview = document.getElementById("onboarding-preview")
  const contractSection = document.getElementById("contract-section")
  const dashboardSection = document.getElementById("dashboard-section")
  const contractUserName = document.getElementById("contract-user-name")
  const dashboardUserName = document.getElementById("dashboard-user-name")
  const userContractRow = document.getElementById("user-contract-row")

  if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
      e.preventDefault()

      const userName = document.getElementById("user-name").value
      const userEmail = document.getElementById("user-email").value
      const userPhone = document.getElementById("user-phone").value

      // Validate inputs
      if (!userName || !userEmail || !userPhone) {
        alert("لطفاً تمام فیلدها را پر کنید.")
        return
      }

      // Email validation
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+\$/
      if (!emailPattern.test(userEmail)) {
        alert("لطفاً یک ایمیل معتبر وارد کنید.")
        return
      }

      // Phone validation
      const phonePattern = /^09[0-9]{9}\$/
      if (!phonePattern.test(userPhone)) {
        alert("لطفاً شماره تماس را با فرمت صحیح وارد کنید (مثال: 09123456789)")
        return
      }

      // Show preview sections
      if (onboardingPreview) {
        onboardingPreview.setAttribute("aria-hidden", "false")
      }

      if (contractSection) {
        contractSection.setAttribute("aria-hidden", "false")
        contractSection.scrollIntoView({ behavior: "smooth", block: "start" })
      }

      if (dashboardSection) {
        dashboardSection.setAttribute("aria-hidden", "false")
      }

      // Update user name in contract and dashboard
      if (contractUserName) {
        contractUserName.textContent = userName
      }

      if (dashboardUserName && userContractRow) {
        dashboardUserName.textContent = userName
        userContractRow.setAttribute("aria-hidden", "false")
      }
    })
  }

  // Signature Canvas Implementation
  const canvas = document.getElementById("signature-canvas")
  const clearBtn = document.getElementById("clear-signature")
  const saveBtn = document.getElementById("save-signature")
  const signatureStatus = document.getElementById("signature-status")

  if (canvas) {
    const ctx = canvas.getContext("2d")
    let isDrawing = false
    let lastX = 0
    let lastY = 0

    // Set canvas drawing style
    ctx.strokeStyle = getComputedStyle(document.documentElement)
      .getPropertyValue("--color-primary")
      .trim()
    ctx.lineWidth = 2
    ctx.lineCap = "round"
    ctx.lineJoin = "round"

    function startDrawing(e) {
      isDrawing = true
      const rect = canvas.getBoundingClientRect()
      const x = (e.clientX || e.touches[0].clientX) - rect.left
      const y = (e.clientY || e.touches[0].clientY) - rect.top
      lastX = x
      lastY = y
    }

    function draw(e) {
      if (!isDrawing) return

      e.preventDefault()
      const rect = canvas.getBoundingClientRect()
      const x = (e.clientX || e.touches[0].clientX) - rect.left
      const y = (e.clientY || e.touches[0].clientY) - rect.top

      ctx.beginPath()
      ctx.moveTo(lastX, lastY)
      ctx.lineTo(x, y)
      ctx.stroke()

      lastX = x
      lastY = y
    }

    function stopDrawing() {
      isDrawing = false
    }

    // Mouse events
    canvas.addEventListener("mousedown", startDrawing)
    canvas.addEventListener("mousemove", draw)
    canvas.addEventListener("mouseup", stopDrawing)
    canvas.addEventListener("mouseout", stopDrawing)

    // Touch events
    canvas.addEventListener("touchstart", startDrawing)
    canvas.addEventListener("touchmove", draw)
    canvas.addEventListener("touchend", stopDrawing)

    // Clear button
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        if (signatureStatus) {
          signatureStatus.textContent = "در انتظار امضا"
          signatureStatus.style.background = "var(--color-secondary-90)"
        }
      })
    }

    // Save button
    if (saveBtn) {
      saveBtn.addEventListener("click", function () {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
        let hasContent = false

        for (let i = 0; i < imageData.data.length; i += 4) {
          if (imageData.data[i + 3] !== 0) {
            hasContent = true
            break
          }
        }

        if (!hasContent) {
          alert("لطفاً ابتدا امضای خود را رسم کنید.")
          return
        }

        if (signatureStatus) {
          signatureStatus.textContent = "امضا شده"
          signatureStatus.style.background = "var(--color-primary-90)"
        }

        // Show dashboard after signature
        if (dashboardSection) {
          dashboardSection.setAttribute("aria-hidden", "false")
          setTimeout(() => {
            dashboardSection.scrollIntoView({
              behavior: "smooth",
              block: "start",
            })
          }, 300)
        }

        // Animation feedback
        saveBtn.style.transform = "scale(1.02)"
        setTimeout(() => {
          saveBtn.style.transform = ""
        }, 200)
      })
    }
  }

  // Trust section demo buttons
  const demoBtn = document.getElementById("demo-btn")
  const accountBtn = document.getElementById("account-btn")

  if (demoBtn) {
    demoBtn.addEventListener("click", function () {
      if (contractSection) {
        contractSection.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    })
  }

  if (accountBtn) {
    accountBtn.addEventListener("click", function () {
      if (signupSection) {
        signupSection.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    })
  }
})()
</script>`}
          ></Script>
        </div>
      </div>
      <section
        id="hero-section"
        aria-label="قسمت اصلی"
        className="hero-wrapper"
      >
        <div className="hero">
          <div className="hero-left">
            <h1 className="hero-title">مدیریت هوشمند قرارداد ساده شد</h1>
            <p className="hero-subtitle">
              {' '}
              یک پلتفرم امن و حرفه‌ای برای ثبت کاربران، ایجاد و امضای قراردادهای
              دیجیتال—طراحی شده برای مدیران و تیم‌های حقوقی که به سرعت، شفافیت و
              اطمینان نیاز دارند.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <button
              id="hero-cta"
              aria-expanded="false"
              aria-controls="signup-form-section"
              className="btn btn-primary btn-lg"
            >
              {' '}
              ثبت نام اکنون
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </button>
          </div>
          <div className="hero-right">
            <div className="preview-card contract-preview-card">
              <div className="card-icon-header">
                <div className="icon-wrapper">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    >
                      <path d="M8 21H6a3 3 0 0 1-3-3v-1h5.5M17 8.5V5a2 2 0 1 1 2 2h-2"></path>
                      <path d="M19 3H8a3 3 0 0 0-3 3v11M9 7h4m-4 4h4m5.42 1.61a2.1 2.1 0 0 1 2.97 2.97L15 22h-3v-3z"></path>
                    </g>
                  </svg>
                </div>
                <h3>قرارداد دیجیتال</h3>
              </div>
              <p className="card-text">پیش‌نمایش فوری قرارداد پس از ثبت‌نام</p>
              <div className="card-status">
                <span className="status-badge pending">در انتظار</span>
              </div>
            </div>
            <div className="preview-card signature-preview-card">
              <div className="card-icon-header">
                <div className="icon-wrapper">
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
                      d="m21 17l-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284M3 21h18"
                    ></path>
                  </svg>
                </div>
                <h3>امضای دیجیتال</h3>
              </div>
              <p className="card-text">تجربه واقعی امضای الکترونیکی</p>
              <div className="signature-box-preview"></div>
            </div>
            <div className="preview-card dashboard-preview-card">
              <div className="card-icon-header">
                <div className="icon-wrapper">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    >
                      <rect width="7" height="9" x="3" y="3" rx="1"></rect>
                      <rect width="7" height="5" x="14" y="3" rx="1"></rect>
                      <rect width="7" height="9" x="14" y="12" rx="1"></rect>
                      <rect width="7" height="5" x="3" y="16" rx="1"></rect>
                    </g>
                  </svg>
                </div>
                <h3>داشبورد</h3>
              </div>
              <p className="card-text">مدیریت و پیگیری تمام قراردادها</p>
              <div className="mini-metrics">
                <div className="metric-item">
                  <span className="metric-value">3</span>
                  <span className="metric-label">قرارداد فعال</span>
                </div>
                <div className="metric-item">
                  <span className="metric-value">2</span>
                  <span className="metric-label">امضا شده</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id="signup-form-section"
        aria-label="ثبت‌نام"
        aria-hidden="true"
        className="onboarding-section"
      >
        <div className="onboarding-container">
          <div className="onboarding-left">
            <div className="onboarding-card">
              <h2 className="section-title">شروع سریع — تنها با سه فیلد</h2>
              <p className="section-subtitle">
                {' '}
                ثبت نام امن و بدون دردسر برای تیم‌های حرفه‌ای.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <form
                id="signup-form"
                role="form"
                aria-label="فرم ثبت‌نام"
                className="signup-form"
              >
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="user-name">
                      <span>
                        {' '}
                        نام کامل
                        <span
                          dangerouslySetInnerHTML={{
                            __html: ' ',
                          }}
                        />
                      </span>
                      <span className="home-required1">*</span>
                    </label>
                    <input
                      type="text"
                      id="user-name"
                      name="true"
                      required="true"
                      aria-required="true"
                      aria-describedby="name-hint"
                    />
                    <span id="name-hint" className="field-hint">
                      {' '}
                      نام و نام خانوادگی خود را وارد کنید
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </div>
                  <div className="form-field">
                    <label htmlFor="user-email">
                      <span>
                        {' '}
                        ایمیل کاری
                        <span
                          dangerouslySetInnerHTML={{
                            __html: ' ',
                          }}
                        />
                      </span>
                      <span className="home-required2">*</span>
                    </label>
                    <input
                      type="email"
                      id="user-email"
                      name="email"
                      required="true"
                      aria-required="true"
                      aria-describedby="email-hint"
                    />
                    <span id="email-hint" className="field-hint">
                      {' '}
                      ایمیل معتبر برای ارسال پیش‌نمایش
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="user-phone">
                    <span>
                      {' '}
                      شماره تماس
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                    <span className="home-required3">*</span>
                  </label>
                  <input
                    type="tel"
                    id="user-phone"
                    name="phone"
                    pattern="[0-9]&#123;11&#125;"
                    required="true"
                    aria-required="true"
                    aria-describedby="phone-hint"
                  />
                  <span id="phone-hint" className="field-hint">
                    {' '}
                    شماره همراه با پیش‌شماره (مثال: 09123456789)
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </div>
                <p className="privacy-note">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    >
                      <rect
                        width="18"
                        height="11"
                        x="3"
                        y="11"
                        rx="2"
                        ry="2"
                      ></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </g>
                  </svg>
                  <span>
                    {' '}
                    حریم خصوصی تضمین‌شده: اطلاعات شما فقط برای ایجاد دمو استفاده
                    می‌شود و به هیچ‌وجه ذخیره یا منتشر نخواهد شد.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </span>
                </p>
                <button
                  type="submit"
                  aria-label="ثبت نام اکنون"
                  className="btn btn-primary btn-lg"
                >
                  {' '}
                  ثبت نام اکنون — شروع رایگان و فوری
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </button>
              </form>
            </div>
          </div>
          <div
            id="onboarding-preview"
            aria-hidden="true"
            className="onboarding-right"
          >
            <div className="preview-image-card">
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                alt="حرفه‌ای‌های موفق در حال امضای قرارداد"
              />
              <div className="image-overlay">
                <p className="overlay-text">
                  {' '}
                  پس از ثبت: پیش‌نمایش قرارداد آماده می‌شود تا فرایند امضا و
                  جریان کاری را در همان لحظه تجربه کنید.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id="contract-section"
        aria-label="پیش‌نمایش قرارداد"
        aria-hidden="true"
        className="contract-section"
      >
        <div className="contract-panel">
          <div className="contract-reading">
            <h2 className="preview-title">
              پیش‌نمایش قرارداد — توافق‌نامه خدمات
            </h2>
            <div className="meta">
              <p>
                <span>
                  {' '}
                  قرارداد شماره:
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
                <span className="home-text22">CTR-2025-001</span>
              </p>
              <p>
                <span>
                  {' '}
                  تاریخ:
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
                <span className="home-text25">15 فروردین 1404</span>
              </p>
            </div>
            <div className="contract-body">
              <p>
                <span className="home-text27">طرف اول:</span>
                <span>
                  {' '}
                  ارائه‌دهنده خدمات — قراردادساز
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
              </p>
              <p>
                <span className="home-text30">طرف دوم:</span>
                <span id="contract-user-name">مشتری</span>
              </p>
              <p>
                <span className="home-text33">موضوع:</span>
                <span>
                  {' '}
                  ارائه سرویس مدیریت قرارداد دیجیتال
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
              </p>
              <p>
                <span className="home-text36">مدت قرارداد:</span>
                <span>
                  {' '}
                  ۱۲ ماه
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </span>
              </p>
              <h3>خلاصه تعهدات:</h3>
              <p>
                {' '}
                ارائه پلتفرم امن برای ایجاد، ارسال و امضای الکترونیک قراردادها؛
                پشتیبانی فنی و نگهداری مطابق سطح سرویس توافق‌شده. این قرارداد
                شامل تمامی شرایط و ضوابط استفاده از سیستم مدیریت قرارداد دیجیتال
                می‌باشد.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
              <p className="note">
                {' '}
                این پیش‌نمایش یک نمونه واقعی از قرارداد دیجیتال است که پس از
                ثبت‌نام به‌صورت امن ذخیره و قابل پیگیری خواهد بود.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
          </div>
          <div className="signature-widget">
            <h3>کادر امضا دیجیتال</h3>
            <p className="widget-desc">
              {' '}
              برای شبیه‌سازی امضا، انگشت یا ماوس را روی جعبه امضا بکشید.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <canvas
              id="signature-canvas"
              width="320"
              height="180"
              role="img"
              aria-label="ورودی امضا"
              className="signature-canvas"
            ></canvas>
            <div className="signature-status">
              <span id="signature-status" className="status-chip">
                در انتظار امضا
              </span>
            </div>
            <div className="actions">
              <button
                type="button"
                id="clear-signature"
                aria-label="پاک کردن امضا"
                className="btn-clear"
              >
                {' '}
                پاک کردن
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </button>
              <button
                type="button"
                id="save-signature"
                aria-label="ثبت امضا"
                className="btn-save"
              >
                {' '}
                ثبت امضا
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </button>
            </div>
            <p className="guide-text">
              {' '}
              راهنما: این پیش‌نمایش روی همه دستگاه‌ها واکنش‌گرا طراحی شده و بعد
              از ثبت‌نام، نمونه قرارداد و امضا در بخش داشبورد قابل مشاهده است.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
          </div>
        </div>
      </section>
      <section
        id="dashboard-section"
        aria-label="پیش‌نمایش داشبورد"
        aria-hidden="true"
        className="dashboard-section"
      >
        <div className="dashboard-container">
          <div className="dashboard-intro">
            <h2 className="section-title">پیش‌نمایش داشبورد</h2>
            <p className="section-content">
              نگاهی کوتاه به جریان کاری امن و حرفه‌ای
            </p>
          </div>
          <div className="dashboard-table">
            <div
              role="table"
              aria-label="جدول قراردادها"
              className="table-wrapper"
            >
              <div role="row" className="table-header">
                <div role="columnheader" className="table-cell">
                  <span>نام کاربر</span>
                </div>
                <div role="columnheader" className="table-cell">
                  <span>شناسه قرارداد</span>
                </div>
                <div role="columnheader" className="table-cell">
                  <span>وضعیت</span>
                </div>
              </div>
              <div role="row" tabindex="0" className="table-row">
                <div role="cell" className="table-cell">
                  <span>رضا محمدی</span>
                </div>
                <div role="cell" className="table-cell">
                  <span>CTR-2025-001</span>
                </div>
                <div role="cell" className="table-cell">
                  <span className="status-badge signed">امضا شده</span>
                </div>
              </div>
              <div role="row" tabindex="0" className="table-row">
                <div role="cell" className="table-cell">
                  <span>شرکت پارس تجارت</span>
                </div>
                <div role="cell" className="table-cell">
                  <span>CTR-2025-014</span>
                </div>
                <div role="cell" className="table-cell">
                  <span className="status-badge pending">در انتظار</span>
                </div>
              </div>
              <div role="row" tabindex="0" className="table-row">
                <div role="cell" className="table-cell">
                  <span>نگین احمدی</span>
                </div>
                <div role="cell" className="table-cell">
                  <span>CTR-2025-027</span>
                </div>
                <div role="cell" className="table-cell">
                  <span className="status-badge signed">امضا شده</span>
                </div>
              </div>
              <div
                role="row"
                tabindex="0"
                id="user-contract-row"
                aria-hidden="true"
                className="table-row"
              >
                <div role="cell" className="table-cell">
                  <span id="dashboard-user-name">—</span>
                </div>
                <div role="cell" className="table-cell">
                  <span>CTR-2025-NEW</span>
                </div>
                <div role="cell" className="table-cell">
                  <span className="status-badge pending">در انتظار</span>
                </div>
              </div>
            </div>
          </div>
          <div className="dashboard-metrics">
            <div className="metric-card">
              <div className="metric-icon">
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
                    d="M20 6L9 17l-5-5"
                  ></path>
                </svg>
              </div>
              <div className="metric-content">
                <span className="metric-number">2</span>
                <span className="metric-label">امضا شده</span>
              </div>
            </div>
            <div className="metric-card">
              <div className="metric-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  >
                    <path d="M12 6v6l4 2"></path>
                    <circle cx="12" cy="12" r="10"></circle>
                  </g>
                </svg>
              </div>
              <div className="metric-content">
                <span className="metric-number">1</span>
                <span className="metric-label">در انتظار</span>
              </div>
            </div>
            <div className="action-card">
              <p className="action-desc">
                {' '}
                نمای کوچک داشبورد نشان‌دهنده پیگیری آسان قراردادها، وضعیت شفاف
                امضا و دسترسی سریع برای تصمیم‌گیران است.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        id="trust-section"
        aria-label="اعتماد و اطمینان"
        className="trust-section"
      >
        <div className="trust-container">
          <div className="trust-left">
            <h2 className="section-title">اعتماد تجاری، تصمیم‌گیری سریع</h2>
            <p className="section-content">
              {' '}
              قراردادساز راه‌حل امن و حرفه‌ای برای مدیریت قراردادهاست — ساده،
              قابل ردیابی و مطابق استانداردهای کسب‌وکار.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </p>
            <div className="trust-ctas">
              <button id="demo-btn" className="btn btn-lg btn-outline">
                {' '}
                نمایش دموی کامل
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </button>
              <button id="account-btn" className="btn btn-lg btn-secondary">
                {' '}
                ایجاد حساب رایگان
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </button>
            </div>
          </div>
          <div className="trust-center">
            <div className="trust-card large-card">
              <div className="card-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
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
              </div>
              <h3>اطمینان از سازگاری</h3>
              <p>
                {' '}
                داده‌ها روی کلاینت رمزنگاری‌شده و پیش‌نمایش قرارداد بدون ارسال
                به سرور تا زمان تأیید شما نمایش داده می‌شود.
                <span
                  dangerouslySetInnerHTML={{
                    __html: ' ',
                  }}
                />
              </p>
            </div>
            <div className="trust-card">
              <div className="card-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  >
                    <path d="M12 6v6l4 2"></path>
                    <circle cx="12" cy="12" r="10"></circle>
                  </g>
                </svg>
              </div>
              <h3>پشتیبانی 24/7</h3>
              <p>پشتیبانی مستمر برای تیم‌های شما</p>
            </div>
            <div className="trust-card">
              <div className="card-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  >
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </g>
                </svg>
              </div>
              <h3>کسب‌وکارهای همکار</h3>
              <p>اعتماد بیش از 100+ شرکت</p>
            </div>
          </div>
          <div className="trust-right">
            <div className="preview-callout-card">
              <img
                src="https://images.pexels.com/photos/7641842/pexels-photo-7641842.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=650&amp;w=940"
                alt="امضای قرارداد حرفه‌ای"
              />
              <div className="callout-content">
                <h3>شروع امن</h3>
                <p>
                  {' '}
                  ثبت‌نام سریع و دسترسی آزمایشی به داشبورد. مناسب برای مدیران
                  حقوقی و تیم‌های فروش.
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id="features-section"
        aria-label="ویژگی‌ها"
        className="features-section"
      >
        <div className="features">
          <div className="features-left">
            <div className="card-list">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    >
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </g>
                  </svg>
                </div>
                <h3>ثبت کاربران امن</h3>
                <p>
                  {' '}
                  ثبت و مدیریت کاربران با فرم‌های کوتاه، اعتبارسنجی دقیق و
                  ذخیره‌سازی ایمن
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    >
                      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
                      <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
                    </g>
                  </svg>
                </div>
                <h3>مدیریت هوشمند قراردادها</h3>
                <p>ایجاد، پیش‌نمایش و نسخه‌بندی قراردادها در یک رابط کامپکت</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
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
                      d="m21 17l-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284M3 21h18"
                    ></path>
                  </svg>
                </div>
                <h3>شبیه‌ساز امضای دیجیتال</h3>
                <p>
                  {' '}
                  جعبه امضای تعاملی برای تمرین جریان امضا: رسم، پاک‌کردن و تایید
                  امضا
                  <span
                    dangerouslySetInnerHTML={{
                      __html: ' ',
                    }}
                  />
                </p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    >
                      <rect width="7" height="9" x="3" y="3" rx="1"></rect>
                      <rect width="7" height="5" x="14" y="3" rx="1"></rect>
                      <rect width="7" height="9" x="14" y="12" rx="1"></rect>
                      <rect width="7" height="5" x="3" y="16" rx="1"></rect>
                    </g>
                  </svg>
                </div>
                <h3>داشبورد کوچک و قابل فهم</h3>
                <p>جدول نمونه با نمایش وضعیت امضاها و جریان کاری</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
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
                      d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
                    ></path>
                  </svg>
                </div>
                <h3>امنیت و قابلیت اطمینان</h3>
                <p>نمایش اقدامات پایه‌ای امنیتی به‌صورت شفاف در رابط</p>
              </div>
            </div>
          </div>
          <div className="features-right">
            <div className="preview-panel">
              <h3>نمایش عملی سیستم</h3>
              <div className="preview-contract-sample">
                <div className="sample-header">
                  <h4>نمونه قرارداد</h4>
                  <span className="status-badge signed">آماده امضا</span>
                </div>
                <div className="sample-content">
                  <p className="sample-line">
                    <span className="home-text72">شناسه:</span>
                    <span>
                      {' '}
                      CTR-2025-001
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </p>
                  <p className="sample-line">
                    <span className="home-text74">تاریخ:</span>
                    <span>
                      {' '}
                      15 فروردین 1404
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </p>
                  <p className="sample-line">
                    <span className="home-text76">طرفین:</span>
                    <span>
                      {' '}
                      قراردادساز و مشتری
                      <span
                        dangerouslySetInnerHTML={{
                          __html: ' ',
                        }}
                      />
                    </span>
                  </p>
                  <div className="sample-divider"></div>
                  <p className="sample-text">
                    {' '}
                    این یک پیش‌نمایش از قرارداد دیجیتال است که با استفاده از
                    سیستم ما ایجاد می‌شود. تمامی جزئیات قابل ویرایش و قابل تنظیم
                    هستند.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
              </div>
              <div className="preview-signature-area">
                <h4>منطقه امضا</h4>
                <div className="signature-placeholder">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="m21 17l-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284M3 21h18"
                    ></path>
                  </svg>
                  <p>امضای شما اینجا نمایش داده می‌شود</p>
                </div>
              </div>
              <div className="preview-actions">
                <button className="btn btn-primary">مشاهده کامل</button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id="metrics-section"
        role="region"
        aria-labelledby="metrics-heading"
        className="metrics-section"
      >
        <div className="metrics-wrapper">
          <h2 id="metrics-heading" className="section-title">
            آمار و عملکرد
          </h2>
          <div className="metrics-panel">
            <div className="metrics-grid">
              <div className="metric-box card-feature">
                <div className="metric-box-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    >
                      <path d="M12 6v6l4 2"></path>
                      <circle cx="12" cy="12" r="10"></circle>
                    </g>
                  </svg>
                </div>
                <div className="metric-box-content">
                  <h3>سرعت راه‌اندازی</h3>
                  <div className="metric-value-large">
                    <span>۳ دقیقه</span>
                  </div>
                  <p className="metric-desc">
                    {' '}
                    میانگین زمان تا اولین قرارداد — کاهش زمان کاری و تسریع
                    فرآیندهای کاری
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
              </div>
              <div className="metric-box card-sec">
                <div className="metric-box-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    >
                      <rect
                        width="18"
                        height="11"
                        x="3"
                        y="11"
                        rx="2"
                        ry="2"
                      ></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </g>
                  </svg>
                </div>
                <div className="metric-box-content">
                  <h3>امنیت سازمانی</h3>
                  <div className="metric-value-large">
                    <span>256-bit</span>
                  </div>
                  <p className="metric-desc">
                    {' '}
                    رمزگذاری انتها‌به‌انتها و تأیید هویت دو مرحله‌ای برای هر
                    امضا
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
              </div>
              <div className="metric-box card-rel">
                <div className="metric-box-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    >
                      <path d="M16 7h6v6"></path>
                      <path d="m22 7l-8.5 8.5l-5-5L2 17"></path>
                    </g>
                  </svg>
                </div>
                <div className="metric-box-content">
                  <h3>قابلیت اطمینان</h3>
                  <div className="metric-value-large">
                    <span>99.9%</span>
                  </div>
                  <p className="metric-desc">
                    {' '}
                    آپتایم تضمین شده برای دسترسی بدون وقفه به قراردادها
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
              </div>
              <div className="metric-box card-scap">
                <div className="metric-box-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M20 6L9 17l-5-5"
                    ></path>
                  </svg>
                </div>
                <div className="metric-box-content">
                  <h3>انطباق قانونی</h3>
                  <p className="metric-desc">
                    {' '}
                    سازگار با استانداردهای حقوقی و محافظت از داده‌های مشتری.
                    پیگیری و گزارش‌دهی بلادرنگ از وضعیت امضاها.
                    <span
                      dangerouslySetInnerHTML={{
                        __html: ' ',
                      }}
                    />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <footer role="contentinfo" className="site-footer">
        <div className="footer-content1">
          <div className="footer-brand">
            <h3>قراردادساز</h3>
            <p>مدیریت هوشمند قرارداد، ساده و امن</p>
          </div>
          <div className="footer-links1">
            <a href="#privacy">
              <div>
                <span>حریم خصوصی</span>
              </div>
            </a>
            <a href="#contact">
              <div>
                <span>تماس با ما</span>
              </div>
            </a>
            <a href="#terms">
              <div>
                <span>شرایط استفاده</span>
              </div>
            </a>
          </div>
          <div className="footer-credit">
            <p>دمو توسط امیرحسین زروندی ساخته شده است</p>
            <p className="copyright">
              © 2025 قراردادساز. تمامی حقوق محفوظ است.
            </p>
          </div>
        </div>
      </footer>
      <Footer></Footer>
      <a href="https://play.teleporthq.io/signup">
        <div aria-label="Sign up to TeleportHQ" className="home-container20">
          <svg
            width="24"
            height="24"
            viewBox="0 0 19 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="home-icon76"
          >
            <path
              d="M9.1017 4.64355H2.17867C0.711684 4.64355 -0.477539 5.79975 -0.477539 7.22599V13.9567C-0.477539 15.3829 0.711684 16.5391 2.17867 16.5391H9.1017C10.5687 16.5391 11.7579 15.3829 11.7579 13.9567V7.22599C11.7579 5.79975 10.5687 4.64355 9.1017 4.64355Z"
              fill="#B23ADE"
            ></path>
            <path
              d="M10.9733 12.7878C14.4208 12.7878 17.2156 10.0706 17.2156 6.71886C17.2156 3.3671 14.4208 0.649963 10.9733 0.649963C7.52573 0.649963 4.73096 3.3671 4.73096 6.71886C4.73096 10.0706 7.52573 12.7878 10.9733 12.7878Z"
              fill="#FF5C5C"
            ></path>
            <path
              d="M17.7373 13.3654C19.1497 14.1588 19.1497 15.4634 17.7373 16.2493L10.0865 20.5387C8.67402 21.332 7.51855 20.6836 7.51855 19.0968V10.5141C7.51855 8.92916 8.67402 8.2807 10.0865 9.07221L17.7373 13.3654Z"
              fill="#2874DE"
            ></path>
          </svg>
          <span className="home-text93">Built in TeleportHQ</span>
        </div>
      </a>
    </div>
  )
}

export default Home
