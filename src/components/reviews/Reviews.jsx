import React, { useEffect, useState } from "react";
import { List, Avatar, Row, Col, Rate, Card, Carousel } from "antd";
import { GetReviews } from "../../apicalls/users";
import "./reviews.css";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await GetReviews();
      if (response.success) {
        setReviews(response.data);
      }
    } catch (error) {
      console.error("Failed to fetch reviews:", error.message);
    }
  };

  return (
    <div className="container px-4 py-5 ath-custom-margin">
      <h2 className="text-start ath-feature-text mb-5">
        <strong>Customer</strong> Review
      </h2>
      <Carousel
        slidesToShow={3}
        slidesToScroll={2}
        arrows
        autoplay
        autoplaySpeed={5000}
        infinite
        backgroundColor= "#000"
        className="custom-carousel"
      >
        {reviews.map((item) => (
          <div key={item._id}>
            <Row gutter={[16, 16]}>
              <Col span={16}>
                <Card className="shadow ath-review-card">
                  <List.Item.Meta
                    avatar={<Avatar size={64}>{item.user.firstName[0]}</Avatar>}
                    title={
                      <strong>{`${item.user.firstName} ${item.user.lastName}`}</strong>
                    }
                    description={<Rate disabled defaultValue={item.rating} />}
                  />
                  <p>{item.review}</p>
                  <small>{new Date(item.createdAt).toLocaleString()}</small>
                </Card>
              </Col>
            </Row>
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default Reviews;
