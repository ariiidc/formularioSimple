import { useForm } from "react-hook-form";
const Forms = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  return (
    <div className="bg-gray-900 text-white flex min-h-screen flex-col justify-center items-center p-5">
      <form
        className="gap-4 flex flex-col  bg-gray-800 rounded-2xl p-10 w-fit text-xl "
        onSubmit={handleSubmit((datos) =>
          alert("Tus datos fueron enviados correctamente"),
          (errores)=>{
            if(Object.values(errores).some((error)=>error.type==="required")){
                alert("Completar todos los campos")
            }
          }
        )}
      >
        <div className="flex flex-col">
          <label className="px-4" htmlFor="nombre">
            Ingresa tu nombre
          </label>
          <input
            className="bg-gray-900 rounded-xl p-4 m-4 focus:bg-purple-950"
            placeholder="Tu nombre"
            id="nombre"
            name="nombre"
            type="text"
            {...register("nombre", {
              required: "Nombre es obligatorio",
              minLength: { value: 2, message: "El minimo es 2 caracteres" },
              maxLength: { value: 15, message: "El maximo es 15 caracteres" },
            })}
          ></input>
          {errors.nombre && <p>{errors.nombre.message}</p>}
        </div>
        <div className="flex flex-col">
          <label className="px-4" htmlFor="apellido">
            Ingresa tu apellido
          </label>
          <input
            className="bg-gray-900 rounded-xl p-4 m-4 focus:bg-purple-950"
            placeholder="Tu apellido"
            id="apellido"
            name="apellido"
            type="text"
            {...register("apellido", {
              required: "Apellido es obligatorio",
              minLength: { value: 2, message: "El minimo es 2 caracteres" },
              maxLength: { value: 15, message: "El maximo es 15 caracteres" },
            })}
          ></input>
          {errors.apellido && <p>{errors.apellido.message}</p>}
        </div>
        <div className="flex flex-col">
          <label className="px-4" htmlFor="email">
            Ingresa tu email
          </label>
          <input
            className="bg-gray-900 rounded-xl p-4 m-4 focus:bg-purple-950"
            placeholder="Ej: ejemplo@gmail.com"
            id="email"
            name="email"
            type="email"
            {...register("email", {
              required: "Email es obligatorio",
              minLength: { value: 6, message: "El minimo es 6 caracteres" },
              maxLength: { value: 30, message: "El maximo es 30 caracteres" },
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email" },
            })}
          ></input>
          {errors.email && <p>{errors.email.message}</p>}
        </div>
        <div className="flex flex-col">
          <label className="px-4" htmlFor="dni">
            Ingresa tu DNI
          </label>
          <input
            className="bg-gray-900 rounded-xl p-4 m-4 focus:bg-purple-950 "
            placeholder="Ej: 35123456"
            id="dni"
            name="dni"
            type="text"
            {...register("dni", {
              required: "DNI es obligatorio",
              minLength: { value: 7, message: "El minimo es 7 caracteres" },
              maxLength: { value: 9, message: "El maximo es 9 caracteres" },
              pattern: { value: /^[0-9]+$/, message: "Ingresá solo números" },
            })}
          ></input>
          {errors.dni && <p>{errors.dni.message}</p>}
        </div>
        <button
          className="bg-purple-900 rounded-xl p-4 m-4 [&:hover]:bg-purple-950"
          type="submit"
        >
          Enviar
        </button>
      </form>
    </div>
  );
};

export default Forms;
