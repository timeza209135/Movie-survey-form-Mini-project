import { useState } from "react";
import { RotateCcw, Send } from "lucide-react";
import movies from "../rawdata/movies";
import MovieSelect from "./MovieSelect";
import SurveySummary from "./SurveySummary";

export default function SurveyForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [movie, setMovie] = useState("");
  const [comment, setComment] = useState("");
  const [nameErrorMessage, setNameErrorMessage] = useState("");
  const [emailErrorMessage, setEmailErrorMessage] = useState("");
  const [movieErrorMessage, setMovieErrorMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function handleSubmit(event) {
    event.preventDefault();

    const nameError = name.trim() === "";
    const emailEmpty = email.trim() === "";
    const emailInvalid = !emailEmpty && !emailPattern.test(email.trim());
    const movieError = movie === "";

    setNameErrorMessage(nameError ? "โปรดใส่ชื่อของคุณ" : "");

    if (emailEmpty) {
      setEmailErrorMessage("โปรดใส่อีเมลของคุณ");
    } else if (emailInvalid) {
      setEmailErrorMessage("รูปแบบอีเมลไม่ถูกต้อง");
    } else {
      setEmailErrorMessage("");
    }

    setMovieErrorMessage(movieError ? "กรุณาเลือกหนังที่คุณชอบ" : "");

    if (nameError || emailEmpty || emailInvalid || movieError) {
      return;
    }

    setIsSuccess(true);
  }

  function handleReset() {
    setName("");
    setEmail("");
    setMovie("");
    setComment("");
    setNameErrorMessage("");
    setEmailErrorMessage("");
    setMovieErrorMessage("");
    setIsSuccess(false);
  }

  if (isSuccess) {
    const selectedMovie = movies.find((item) => item.id === movie);

    return (
      <SurveySummary
        name={name.trim()}
        email={email.trim()}
        movieTitle={selectedMovie.title}
        comment={comment.trim()}
        onRestart={handleReset}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="px-5 pb-5 pt-5">
      <div className="mb-4">
        <label htmlFor="name" className="mb-1.5 block text-sm text-gray-600">
          ชื่อ<span className="text-red-500"> *</span>
        </label>
        <input
          id="name"
          name="name"
          placeholder="กรุณากรอกชื่อของคุณ"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={`w-full rounded-md border bg-white px-3 py-2.5 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:ring-2 ${
            nameErrorMessage
              ? "border-red-500 focus:border-red-500 focus:ring-red-100"
              : "border-gray-200 focus:border-violet-500 focus:ring-violet-100"
          }`}
        />
        {nameErrorMessage ? (
          <p className="mt-1 text-sm text-red-500">{nameErrorMessage}</p>
        ) : null}
      </div>

      <div className="mb-4">
        <label htmlFor="email" className="mb-1.5 block text-sm text-gray-600">
          อีเมล<span className="text-red-500"> *</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="example@email.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={`w-full rounded-md border bg-white px-3 py-2.5 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:ring-2 ${
            emailErrorMessage
              ? "border-red-500 focus:border-red-500 focus:ring-red-100"
              : "border-gray-200 focus:border-violet-500 focus:ring-violet-100"
          }`}
        />
        {emailErrorMessage ? (
          <p className="mt-1 text-sm text-red-500">{emailErrorMessage}</p>
        ) : null}
      </div>

      <MovieSelect
        value={movie}
        error={movieErrorMessage}
        onChange={(event) => setMovie(event.target.value)}
      />

      <div className="mb-4">
        <label htmlFor="comment" className="mb-1.5 block text-sm text-gray-600">
          ความคิดเห็นเกี่ยวกับหนัง
        </label>
        <textarea
          id="comment"
          name="comment"
          placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          className="min-h-28 w-full resize-y rounded-md border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
        />
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50"
        >
          <RotateCcw className="h-4 w-4" />
          รีเซ็ต
        </button>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-lg bg-[#7c3aed] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#6d28d9]"
        >
          <Send className="h-4 w-4" />
          ส่งแบบสำรวจ
        </button>
      </div>
    </form>
  );
}
