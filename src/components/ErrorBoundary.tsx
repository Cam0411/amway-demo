import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<any, any> {
  constructor(props: any) {
    super(props);
    (this as any).state = { hasError: false };
  }

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if ((this as any).state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-mesh p-6 text-center">
          <div className="glass p-12 rounded-[3rem] max-w-lg">
            <h2 className="text-4xl font-black text-primary mb-6 tracking-tighter">Đã có lỗi xảy ra</h2>
            <p className="text-primary/60 text-lg font-medium mb-10 leading-relaxed">
              Chúng tôi rất tiếc vì sự cố này. Vui lòng tải lại trang hoặc quay lại sau.
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="bg-primary text-white px-10 py-4 rounded-full font-black tracking-widest hover:scale-105 transition-all shadow-2xl"
            >
              TẢI LẠI TRANG
            </button>
          </div>
        </div>
      );
    }

    return (this as any).props.children;
  }
}

export default ErrorBoundary;
