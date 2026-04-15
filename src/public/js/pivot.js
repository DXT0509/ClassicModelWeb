// pivot.js
// Tạo pivot table tương tác giống Excel bằng PivotTable.js

document.addEventListener('DOMContentLoaded', () => {
  const sourceTable = document.querySelector('.pivot-table');
  const pivotContainer = document.getElementById('pivot-container');

  if (!sourceTable || !pivotContainer) return;

  // Cần jQuery và PivotTable.js
  const jQueryRef = window.jQuery;
  if (!jQueryRef || !jQueryRef.fn || !jQueryRef.fn.pivotUI) {
    return;
  }

  const rows = Array.from(sourceTable.querySelectorAll('tbody tr'));
  if (!rows.length) return;

  // Chuyển từng dòng dữ liệu trong bảng thành 1 record (object)
  const data = rows.map((tr) => {
    const cells = tr.querySelectorAll('td');
    const orderNumber = cells[0]?.textContent.trim();
    const orderDate = cells[1]?.textContent.trim();
    const status = cells[2]?.textContent.trim();
    const customerName = cells[3]?.textContent.trim();
    const productCode = cells[4]?.textContent.trim();
    const productName = cells[5]?.textContent.trim();
    const quantityText = cells[6]?.textContent.replace(/[^0-9-]/g, '') || '0';
    const priceText = cells[7]?.textContent.replace(/[^0-9,-]/g, '').replace('.', '').replace(',', '.') || '0';
    const lineTotalText = cells[8]?.textContent.replace(/[^0-9,-]/g, '').replace('.', '').replace(',', '.') || '0';

    const quantityOrdered = Number(quantityText) || 0;
    const priceEach = Number(priceText) || 0;
    const lineTotal = Number(lineTotalText) || 0;

    return {
      orderNumber,
      orderDate,
      status,
      customerName,
      productCode,
      productName,
      quantityOrdered,
      priceEach,
      lineTotal,
    };
  });

  const $ = jQueryRef;

  // Xóa nội dung cũ (nếu có) và render pivotUI vào container
  pivotContainer.innerHTML = '';

  $(pivotContainer).pivotUI(data, {
    rows: ['customerName'],
    cols: ['productName'],
    vals: ['lineTotal'],
    aggregatorName: 'Sum',
    rendererName: 'Table',
  });
});
