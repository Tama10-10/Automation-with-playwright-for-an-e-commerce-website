import fs from "fs";
import { UserModel } from "../models/user.model";
export function generateRandomNumber(min: number, max: number) {
  return Math.floor(Math.random() * (max - min) + min);
}
//console.log(generateRandomNumber(1000, 9999));
export function saveData(fileUrl: string, data: object) {
  let dataArr: object[] = [];
  if (fs.existsSync(fileUrl)) {
    dataArr = JSON.parse(fs.readFileSync(fileUrl, "utf-8"));
  }
  dataArr.push(data);
  fs.writeFileSync(fileUrl, JSON.stringify(dataArr));
}
export function readData(fileUrl: string): UserModel {
  let dataArr: UserModel[] = [];
  if (fs.existsSync(fileUrl)) {
    dataArr = JSON.parse(fs.readFileSync(fileUrl, "utf-8"));
  }
  return dataArr[dataArr.length - 1];
}
