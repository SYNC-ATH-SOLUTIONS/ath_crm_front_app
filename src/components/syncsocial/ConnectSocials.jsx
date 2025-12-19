import React, { useEffect, useState } from "react";
import { Button, Card, message } from "antd";
import { FacebookOutlined } from "@ant-design/icons";
import { ConnectFacebook } from "../../apicalls/socials";
import MessageInterface from "./MessageInterface";

const ConnectSocials = () => {
  const [loading, setLoading] = useState(false);
  const [fbLoaded, setFbLoaded] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkFb = setInterval(() => {
      if (window.FB) {
        setFbLoaded(true);
        clearInterval(checkFb);
      }
    }, 1000);

    return () => clearInterval(checkFb);
  }, []);

  const handleFacebookLogin = () => {
    if (!fbLoaded) {
      message.error("Facebook SDK not loaded yet. Please wait.");
      return;
    }

    window.FB.login(
      (response) => {
        if (response.authResponse) {
          setLoading(true);
          const { accessToken, userID } = response.authResponse;

          ConnectFacebook({ accessToken, accountId: userID })
            .then((fbResponse) => {
              if (fbResponse.success) {
                message.success("Facebook connected successfully!");
                setIsAuthenticated(true); // Update state to show messages
              } else {
                throw new Error(fbResponse.message);
              }
            })
            .catch(() => {
              message.error("Failed to connect Facebook.");
            })
            .finally(() => {
              setLoading(false);
            });
        } else {
          message.error("Facebook login failed.");
        }
      },
      { scope: "pages_manage_metadata,pages_messaging" }
    );
  };

  return (
    <>
      {!isAuthenticated ? (
        <Card
          title="Connect Your Social Accounts"
          style={{ maxWidth: 400, margin: "20px auto", textAlign: "center" }}
        >
          <Button
            type="primary"
            icon={<FacebookOutlined />}
            style={{ width: "100%" }}
            loading={loading || !fbLoaded}
            onClick={handleFacebookLogin}
            disabled={!fbLoaded}
          >
            {fbLoaded ? "Connect Meta" : "Loading..."}
          </Button>
        </Card>
      ) : (
        <MessageInterface />
      )}
    </>
  );
};

export default ConnectSocials;
