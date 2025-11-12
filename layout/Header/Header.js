import React, { useState } from "react";
import header from "../../core/styles/Header.module.css";
import QuizImage from "../../public/quiz.png";
import Image from "next/image";
import RasnaImg from "../../public/rasna.png";
import Settings from "icons/Settings";
import fetcher from "lib/fetchJson";
import useUser from "lib/useUser";
import Logout from "icons/Logout";
import { ChangePassword } from "components/ChangePassword";

const Header = () => {
  const [dropdown, setDropdown] = useState(false);
  const [modal, setModal] = useState(false);
  const [logoutmodal, setlogoutmodal] = useState(false);

  const Toggle = () => setDropdown(!dropdown);

  const { mutateUser, user } = useUser({
    redirectTo: "/login",
  });

  const passwordToggle = () => setModal(!modal);
  const logouttoggle = () => setlogoutmodal(!logoutmodal);

  const handleLogout = () => {
    mutateUser(fetcher("/api/logout", "POST", {}))
      .then(() => {
        console.log("successfully user logged out");
      })
      .catch((error) => {
        console.error("error in internal logout api", error);
      });
  };

  return (
    <div className={header.wrapper}>
      <div className={header.rasna_wrapper_sticky}>
        <Image src={RasnaImg} width="250px" height="120px" alt="quiz-image" />
      </div>
      <div className={header.block_1}></div>
      <div className={header.block_2}>
        <h1 className={`c-tx-white logtitle`}>
          Rasna{" "}
          <Image src={QuizImage} width="90px" height="70px" alt="quiz-image" />
          Contest
        </h1>
      </div>
      <div className={header.dropdown}>
        <div className={header.block_3} onClick={Toggle}>
          <Settings />
        </div>
        <div
          className={`${header.dopdown_menu} ${dropdown ? header.active : ``}`}
        >
          <ul className={header.link_list}>
            <li className={header.link_drop}>
              <button type="button" onClick={passwordToggle}>
                Change Password
              </button>
            </li>
            <li className={header.link_drop}>
              <button type="button" onClick={logouttoggle}>
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
      <div className={`modal password-popup ${modal ? "active" : ""}`}>
        {modal ? <ChangePassword passwordToggle={passwordToggle} /> : null}
      </div>

      <div className={`modal ${logoutmodal ? "active" : ""}`}>
        <div className="modal-dialog">
          <div className="mb-10 mt-15">
            <Logout />
          </div>
          <h5 className="text-center mb-10 ">Are You Sure to Logout??</h5>
          <div className="divider"></div>
          <div className="button-block">
            <button
              type="button"
              className="custom-link h5"
              onClick={logouttoggle}
            >
              Cancel
            </button>
            <button
              type="button"
              className="custom-button small"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
