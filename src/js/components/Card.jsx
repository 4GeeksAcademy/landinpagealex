import React from "react";

const Card = (props) => {
    return (
        <div className="col-md-3">
            <div className="card text-center">

                <img
                    src={props.image}
                    className="card-img-top"
                    alt=""
                />

                <div className="card-body">
                    <h5>{props.title}</h5>

                    <p>{props.text}</p>
                </div>

                <div className="card-footer">
                    <button className="btn btn-primary">
                        Find Out More!
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Card;