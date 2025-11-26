import type { VideoCardProps } from "./VideoCard";

interface CartProps {
  isOpen: boolean;
  cartItems: VideoCardProps[];
  onClose: () => void;
  onRemove: (id: number) => void;
  onCheckout: () => void;
}

export default function Cart({
  isOpen,
  cartItems,
  onClose,
  onRemove,
  onCheckout,
}: CartProps) {
  // if isOpen is false we render nothing. Clicking the cart button at the top right sets showCaart to true which also makes isOpen true.
  //
  if (!isOpen) return null;

  // calculates total prices of all cartItems.
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      {/* clicking outside closes cart */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.5)", // creates like a semi transparent black overlay, super cool.
          zIndex: 1000, // appears above all other content.
        }}
      />

      {/*Cart Sidebar*/}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          width: "400px",
          height: "100vh",
          backgroundColor: "#525E75",
          zIndex: 1001,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/*Header*/}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px",
            borderBottom: "1px solid #F1DDBF",
          }}
        >
          <h2 style={{ color: "#F1DDBF", margin: 0 }}>My Cart</h2>
          {/*Close button at top right*/}
          <button
            onClick={onClose}
            style={{
              fontSize: "32px",
              background: "none",
              border: "none",
              color: "#F1DDBF",
              cursor: "pointer",
              padding: 0,
            }}
          >
            ×
          </button>
        </div>

        {/*Cart Items*/}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "20px",
          }}
        >
          {cartItems.length === 0 ? (
            <p style={{ color: "#F1DDBF", textAlign: "center" }}>
              Your cart is empty.
            </p>
          ) : (
            cartItems.map((video) => (
              <div
                key={video.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "15px",
                  marginBottom: "10px",
                  backgroundColor: "#92BA92",
                  borderRadius: "8px",
                }}
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontWeight: "bold",
                      color: "#F1DDBF",
                      marginBottom: "5px",
                      fontSize: "14px",
                    }}
                  >
                    {video.name}
                  </div>
                  <div style={{ color: "#F1DDBF", fontSize: "16px" }}>
                    ${video.price}
                  </div>
                </div>
                <button
                  onClick={() => onRemove(video.id)}
                  style={{
                    fontSize: "24px",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "5px",
                  }}
                >
                  🗑️
                </button>
              </div>
            ))
          )}
        </div>

        {/*checkout section*/}
        {cartItems.length > 0 && (
          <div
            style={{
              padding: "20px",
              borderTop: "2px solid #F1DDBF",
              backgroundColor: "#525E75",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "15px",
                fontSize: "18px",
                fontWeight: "bold",
                color: "#F1DDBF",
              }}
            >
              <span>Total:</span>
              <span>${total}</span>
            </div>
            <button
              onClick={onCheckout}
              style={{
                width: "100%",
                padding: "15px",
                backgroundColor: "#92BA92",
                color: "#F1DDBF",
                border: "none",
                borderRadius: "8px",
                fontSize: "18px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
