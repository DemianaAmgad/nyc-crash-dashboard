import Papa from "papaparse";

export function loadCSV() {
  return new Promise((resolve, reject) => {
    Papa.parse("/data/integrated_cleaned_persons.csv", {
      download: true,
      header: true,
      skipEmptyLines: true,
      dynamicTyping: true,
      worker: true,
      complete: (results) => {
        resolve(results.data);
      },
      error: (err) => {
        reject(err);
      },
    });
  });
}
