import Swal from "sweetalert2";

export type SwalOptions = {
  title: string;
  text?: string;
  icon?: "success" | "info" | "error" | "warning";
  showConfirmButton?: boolean;
  timer?: number;
  showCancelButton?: boolean;
  confirmButtonColor?: string;
  cancelButtonColor?: string;
  confirmButtonText?: string;
  cancelButtonText?: string;
};

export function showSwal({
  title,
  text = "",
  icon = "success",
  showConfirmButton = false,
  timer = 10000,
  showCancelButton = false,
  confirmButtonColor = "#3085d6",
  cancelButtonColor = "#d33",
  confirmButtonText = "OK",
  cancelButtonText = "Cancel",
}: SwalOptions) {
  return Swal.fire({
    title,
    text,
    icon,
    showConfirmButton,
    timer,
    showCancelButton,
    confirmButtonColor,
    cancelButtonColor,
    confirmButtonText,
    cancelButtonText,
  });
}
