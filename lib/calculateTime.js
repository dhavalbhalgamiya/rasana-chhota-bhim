export default function caculateTime(miliSeconds) {
  var minutes = Math.floor(miliSeconds / 60000);
  var seconds = ((miliSeconds % 60000) / 1000).toFixed(0);

  return seconds == 60
    ? minutes + 1 + ":00"
    : minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
}
