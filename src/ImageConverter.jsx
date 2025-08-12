import React, { useState } from 'react';
import styles from './ImageConverter.module.css';

function ImageConverter() {
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('');
  const [compressionStats, setCompressionStats] = useState([]);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);
    setStatus('');
    setProgress(0);
    setCompressionStats([]);
    // Gerar previews
    const previewUrls = selectedFiles.map(file => URL.createObjectURL(file));
    setPreviews(previewUrls);
  };

  // Função para converter e salvar imagens com otimização
  const convertImages = async () => {
    setStatus('Convertendo e otimizando...');
    const stats = [];
    const convertedBlobs = [];
    
    // Primeira fase: Converter todas as imagens
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      
      try {
        // Criar canvas para conversão com otimização
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();
        
        const convertedBlob = await new Promise((resolve, reject) => {
          img.onload = () => {
            // Calcular dimensões otimizadas (máximo 1920px na maior dimensão)
            let { width, height } = img;
            const maxDimension = 1920;
            
            if (width > maxDimension || height > maxDimension) {
              if (width > height) {
                height = (height * maxDimension) / width;
                width = maxDimension;
              } else {
                width = (width * maxDimension) / height;
                height = maxDimension;
              }
            }
            
            canvas.width = width;
            canvas.height = height;
            
            // Aplicar filtros de qualidade para reduzir peso
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, 0, 0, width, height);
            
            // Converter para WebP com qualidade otimizada para web (65%)
            canvas.toBlob((blob) => {
              if (blob) {
                // Calcular estatísticas de compressão
                const originalSize = (file.size / 1024).toFixed(2);
                const newSize = (blob.size / 1024).toFixed(2);
                const compression = (((file.size - blob.size) / file.size) * 100).toFixed(1);
                
                stats.push({
                  name: file.name,
                  originalSize,
                  newSize,
                  compression
                });
                
                resolve({
                  blob,
                  fileName: file.name.replace(/\.(png|jpe?g)$/i, '.webp')
                });
              } else {
                reject(new Error('Falha na conversão'));
              }
            }, 'image/webp', 0.65); // Qualidade 65% para ótima compressão
          };
          
          img.onerror = reject;
          img.src = URL.createObjectURL(file);
        });
        
        convertedBlobs.push(convertedBlob);
        setProgress(Math.round(((i + 1) / files.length) * 100));
        
      } catch (error) {
        setStatus(`Erro ao converter ${file.name}: ${error.message}`);
        return;
      }
    }
    
    // Segunda fase: Mostrar estatísticas e aguardar confirmação
    setCompressionStats(stats);
    setStatus('Conversão concluída! Clique em "Fazer Download" para baixar os arquivos.');
    
    // Adicionar botão de download
    const downloadAllButton = document.getElementById('download-all-btn');
    if (downloadAllButton) {
      downloadAllButton.classList.remove(styles.buttonHidden);
      downloadAllButton.classList.add(styles.buttonVisible);
      downloadAllButton.onclick = () => downloadAllFiles(convertedBlobs);
    }
  };
  
  // Função para fazer download de todos os arquivos
  const downloadAllFiles = (convertedBlobs) => {
    setStatus('Iniciando downloads...');
    
    convertedBlobs.forEach((item, index) => {
      setTimeout(() => {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(item.blob);
        link.download = item.fileName;
        
        // Simular clique para abrir diálogo de salvamento
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
        
        // Se é o último arquivo
        if (index === convertedBlobs.length - 1) {
          setTimeout(() => {
            setStatus('Todos os arquivos foram oferecidos para download!');
            const downloadBtn = document.getElementById('download-all-btn');
            if (downloadBtn) {
              downloadBtn.classList.add(styles.buttonHidden);
              downloadBtn.classList.remove(styles.buttonVisible);
            }
          }, 500);
        }
      }, index * 300); // Delay de 300ms entre cada download
    });
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
      <h2 className={styles.title}>
        Conversor PNG/JPEG para WebP Otimizado
      </h2>
      
      <div className={styles.optimizationInfo}>
        <h4 className={styles.optimizationTitle}>Otimizações Aplicadas:</h4>
        <ul className={styles.optimizationList}>
          <li>Redimensionamento inteligente (máx. 1920px)</li>
          <li>Compressão WebP otimizada (65% qualidade)</li>
          <li>Suavização de alta qualidade</li>
          <li>Redução significativa do tamanho do arquivo</li>
        </ul>
      </div>

      <input
        type="file"
        multiple
        accept="image/png,image/jpeg"
        onChange={handleFileChange}
        className={styles.fileInput}
      />
      
      {previews.length > 0 && (
        <div className={`${styles.previewGrid} ${styles.fadeIn}`}>
          {previews.map((src, idx) => (
            <div key={idx} className={styles.previewItem}>
              <img 
                src={src} 
                alt={`preview-${idx}`} 
                className={styles.previewImage}
              />
              <div className={styles.previewName}>
                {files[idx]?.name}
              </div>
              <div className={styles.previewSize}>
                {(files[idx]?.size / 1024).toFixed(2)} KB
              </div>
            </div>
          ))}
        </div>
      )}
      
      <button
        onClick={convertImages}
        disabled={files.length === 0 || status === 'Convertendo e otimizando...'}
        className={`${styles.button} ${styles.buttonPrimary}`}
      >
        {status === 'Convertendo e otimizando...' ? 'Convertendo...' : 'Converter e Otimizar'}
      </button>
      
      <button
        id="download-all-btn"
        className={`${styles.button} ${styles.buttonSuccess} ${styles.buttonHidden}`}
      >
        Fazer Download de Todos os Arquivos
      </button>
      
      {status && (
        <p className={`${styles.status} ${status.includes('Erro') ? styles.statusError : styles.statusSuccess} ${styles.fadeIn}`}>
          {status}
        </p>
      )}
      
      {progress > 0 && progress < 100 && (
        <div className={styles.progressContainer}>
          <div className={styles.progressBar} style={{ width: `${progress}%` }} />
        </div>
      )}
      
      {compressionStats.length > 0 && (
        <div className={`${styles.compressionStats} ${styles.fadeIn}`}>
          <h4 className={styles.compressionTitle}>Estatísticas de Compressão:</h4>
          {compressionStats.map((stat, idx) => (
            <div key={idx} className={styles.compressionItem}>
              <span className={styles.compressionName}>{stat.name}</span>: {stat.originalSize}KB → {stat.newSize}KB 
              <span className={styles.compressionReduction}> (-{stat.compression}%)</span>
            </div>
          ))}
        </div>
      )}
      
    </div>
  </div>
);

}

export default ImageConverter;
