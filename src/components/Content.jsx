import React from "react";
import { useEffect, useState } from "react";
import Clock from "react-clock";
import "react-clock/dist/Clock.css";

const Content = (data) => {
  const [value, setValue] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setValue(new Date()), 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="flex flex-col items-center py-2 my-2">
      <p>
        <Clock value={value} />
      </p>
      <p>
        {data?.data?.name}( {data?.data?.sys.country} )
      </p>
      <h1>
        <img
          src={`https://api.openweathermap.org//img/w/${data?.data?.weather[0].icon}.png`}
          alt=""
        />{" "}
        {data?.data?.main.temp}°C
      </h1>
      <p>
        Feels like {data?.data?.main.feels_like}°C (
        {data?.data?.weather[0].description})
      </p>
    </div>
  );
};

export default Content;
