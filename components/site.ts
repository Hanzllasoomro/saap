export const url = (path: string) =>
  (process.env.NEXT_PUBLIC_BASE_PATH || "") + path;
const email = "soomrohanzlla@gmail.com";
const phone = "+92 3106387577";
export const contact = {
  email,
  phone,
  mail: "mailto:" + email,
  tel: "tel:" + phone.replace(/\s/g, ""),
  instagram: "https://www.instagram.com/hanzllasoomro/",
  github: "https://github.com/Hanzllasoomro",
};
