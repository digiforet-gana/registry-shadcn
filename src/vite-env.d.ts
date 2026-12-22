/* 빌드 시 vite.config.ts의 define으로 주입되는 빌드 버전 */
declare const __APP_VERSION__: string;

/* 선언되지 않은 환경변수 사용 시 타입 에러 발생 */
interface ViteTypeOptions {
  strictImportMetaEnv: unknown;
}
