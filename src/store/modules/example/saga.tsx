import { call, takeLatest, put } from "redux-saga/effects";
import { sayExRequest, sayExFailure, sayExSuccess } from "./exSlice";

const fakeApi = () =>
  new Promise((resolve, reject) => {
    const rand = Math.random() * 1;

    setTimeout(() => {
      if (rand === 1) resolve({ text: "Success" });
      else reject(new Error("Error"));
    }, 1000);
  });

function* handleExample(): Generator {
  try {
    const response = yield call(fakeApi); // chama API
    console.log(response);
    yield put(sayExSuccess()); //success -> update slice
  } catch (error) {
    yield put(sayExFailure()); //error -> update slice
    console.log(error);
  }
}

export default function* exampleSaga() {
  yield takeLatest(sayExRequest.type, handleExample);
}
