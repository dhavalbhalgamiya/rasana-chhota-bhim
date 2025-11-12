import React, { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import { useDispatch, useSelector } from "react-redux";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import Image from "next/image";
import "react-datepicker/dist/react-datepicker.css";
import style from "../../styles/Registration.module.css";
import Logo2 from "../../public/logo-2.png";
import TitleBack from "../../public/register-title.png";
import Calender from "../../icons/calender";
import Checkmark from "../../icons/Checkmark";
import Female from "../../public/female.png";
import Male from "../../public/male.png";
import CheckmarkRound from "../../icons/CheckmarkRound";
import RightArrow from "../../icons/RightArrow";
import UnCheckmarkRound from "../../icons/UnCheckmarkRound";
import { mobileNumberRegex } from "lib/validator";
import useUser from "lib/useUser";
import {
  registerBegin,
  registerFailure,
  registerSuccess,
} from "store/registerSlice";
import fetcher from "lib/fetchJson";
import { useRouter } from "next/router";
import { Loader } from "components/Loader";
import { CommonModal } from "components/CommonModal";
import { hideLoader, showLoader } from "store/appSlice";

const Registration = () => {
  const { mutateUser } = useUser({
    redirectTo: false,
    redirectIfFound: true,
    replace: true,
  });
  const router = useRouter();
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.app);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [mobileNo, setMobileNo] = useState("");
  const [dialCodeAndMob, setDialCodeAndMob] = useState("");
  const [acceptedTC, setAcceptedTC] = useState(true);
  const [isValid, setIsValid] = useState(false);
  const [isMobNoValid, setIsMobNoValid] = useState(false);
  const [registerError, setRegisterError] = useState("");

  const modalToggle = () => setIsModalOpen(!isModalOpen);

  useEffect(() => {
    if (
      fullName !== "" &&
      dob !== "" &&
      gender !== "" &&
      isMobNoValid &&
      acceptedTC
    ) {
      setIsValid(true);
    } else {
      setIsValid(false);
    }
  }, [fullName, dob, gender, isMobNoValid, acceptedTC]);

  const handleRegister = () => {
    const reqBody = {
      full_name: fullName,
      gender: gender === "male" ? 1 : 2,
      dob: dob,
      contry_code: `+${dialCodeAndMob?.contry_code}`,
      phone_number: dialCodeAndMob?.phone_number,
      tc_accepted: acceptedTC ? 1 : 2,
    };

    dispatch(showLoader());
    dispatch(registerBegin());
    mutateUser(fetcher("/api/register", "POST", reqBody))
      .then((res) => {
        dispatch(registerSuccess(res.data));
        dispatch(hideLoader());
        router.push("quiz/round-one");
      })
      .catch((error) => {
        const { data } = error?.response;
        dispatch(registerFailure(data));
        dispatch(hideLoader());
        setRegisterError(data.message);
        console.error("error in internal login api", error.response.data);
      });
  };

  function handleMobileNoChange(value, data, event, formattedValue) {
    setMobileNo(value);
    setDialCodeAndMob({
      contry_code: data?.dialCode,
      phone_number: value.slice(data?.dialCode?.length),
    });
  }

  return (
    <div>
      <div>
        <div className="container">
          <div className={style.main_wrapper}>
            <div className={style.wrapper1}>
              <div className={style.logo}>
                <Image src={Logo2} width={600} height={330} alt="logo-2" />
              </div>
            </div>
            <div className={style.wrapper2}>
              <div className={style.languageselectot_title}>
                <Image
                  src={TitleBack}
                  width={390}
                  height={120}
                  alt="title-background"
                />
                <div className={style.title_wrapper}>
                  <h1 className="din-alter-font f-700">Fill Your Details</h1>
                </div>
              </div>

              <div className="form-wrapper">
                <form>
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="fname"
                      className="form-control"
                      placeholder="Enter your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                  <div className="half-input-wrapper">
                    <div className="form-group">
                      <label>Date of Birth</label>
                      <div className={style.calender_input}>
                        <div className={style.calender_icon_wrapper}>
                          <Calender />
                        </div>
                        <div className={style.calender_input_inner_wrapper}>
                          <DatePicker
                            selected={dob}
                            onChange={(date) => setDob(date)}
                            placeholderText="DD/MM/YYYY"
                            dateFormat="dd/MM/yyyy"
                            customInput={
                              <input
                                type="text"
                                name="fname"
                                className="form-control"
                              />
                            }
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Select Gender</label>
                      <div className="d-flex align-items-center">
                        <div className="form-input-mb me-15">
                          <div className="sm-wrap">
                            <label className={`${style.label} mb-0`}>
                              <input
                                type="radio"
                                name="female"
                                value="female"
                                checked={gender === "female"}
                                onChange={(e) => setGender(e.target.value)}
                                className={`${style.card_input_element}`}
                              />
                              <div
                                className={`panel panel-default ${style.card_input}`}
                              >
                                <div className="d-flex align-items-center justify-content-between w-100">
                                  <div className={`${style.text_bl}`}>
                                    <Image
                                      src={Female}
                                      width={45}
                                      height={45}
                                      className="img-fluid"
                                      alt=""
                                    />
                                  </div>
                                  <div className={style.custom_radio_btn}>
                                    <Checkmark />
                                  </div>
                                </div>
                              </div>
                            </label>
                          </div>
                        </div>
                        <div className="form-input-mb">
                          <div className="sm-wrap">
                            <label className={`${style.label} mb-0`}>
                              <input
                                type="radio"
                                name="male"
                                value="male"
                                checked={gender === "male"}
                                onChange={(e) => setGender(e.target.value)}
                                className={`${style.card_input_element}`}
                              />
                              <div
                                className={`panel panel-default ${style.card_input}`}
                              >
                                <div className="d-flex align-items-center justify-content-between w-100">
                                  <div className={`${style.text_bl} ${style.text_bl_male}`}>
                                    <Image
                                      src={Male}
                                      width={45}
                                      height={45}
                                      className="img-fluid"
                                      alt=""
                                    />
                                  </div>
                                  <div className={style.custom_radio_btn}>
                                    <Checkmark />
                                  </div>
                                </div>
                              </div>
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Mobile Number </label>
                    <PhoneInput
                      value={mobileNo}
                      onChange={handleMobileNoChange}
                      isValid={(value, country) => {
                        const tempMoNo = value.slice(country?.dialCode?.length);
                        if (tempMoNo && !tempMoNo.match(mobileNumberRegex)) {
                          setIsMobNoValid(false);
                          return "Invalid Mobile Number";
                        } else if (!tempMoNo) {
                          setIsMobNoValid(false);
                        } else {
                          setIsMobNoValid(true);
                          return true;
                        }
                      }}
                    />
                  </div>
                  <div className={`form-group ${style.terms_checkbox_wrapper}`}>
                    <label className={style.label}>
                      <input
                        type="checkbox"
                        name="termAndConditions"
                        checked={acceptedTC}
                        onChange={() => setAcceptedTC(!acceptedTC)}
                        className={`${style.card_input_element}`}
                      />
                      <div
                        className={`panel panel-default ${style.card_input}`}
                      >
                        <div className="d-flex align-items-center justify-content-between w-100">
                          <div className={`${style.custom_radio} d-inline-flex`} >
                            {acceptedTC ? (
                              <CheckmarkRound />
                            ) : (
                              <UnCheckmarkRound />
                            )}
                          </div>
                          <h2 className="text-none">
                            I’ve read and accept the{" "}
                            <a className="c-tx-yellow text-underline">
                              terms & conditions*
                            </a>
                          </h2>
                        </div>
                      </div>
                    </label>
                  </div>
                  {registerError && (
                    <p className="c-tx-error">{registerError}</p>
                  )}
                  <div className={`submit_btn`}>
                    <button
                      className={`custom-button continue`}
                      disabled={!isValid}
                      type="button"
                      onClick={handleRegister}
                    >
                      Submit
                      <div className={`arrow`}>
                        <RightArrow />
                      </div>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={isModalOpen ? "modal active" : ""}>
        {isModalOpen ? <CommonModal modalToggle={modalToggle} /> : null}
      </div>
      {loading ? <Loader loading={loading} /> : null}
    </div>
  );
};

export default Registration;
