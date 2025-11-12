import QRCode from 'qrcode';

export async function gerarQRCode(url) {
  return await QRCode.toDataURL(url);
}
