import fs from "fs/promises";
export const readData = async (filePath) => {
  //read the file
  const fileContent = await fs.readFile(filePath, "utf-8");
  //convert json string to js obj
  const parsedData = JSON.parse(fileContent);
  return parsedData;
};
//write data
export const writeData = async (filePath, data) => {
  //convert js obj to json
  const jsonString = JSON.stringify(data, null, 2);
  //write back to the file
  await fs.writeFile(filePath, jsonString, "utf-8");
};
