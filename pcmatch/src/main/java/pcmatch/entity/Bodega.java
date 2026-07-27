package entity;

public class Bodega {
    long id;
    String nombre;
    String direccion;
    int numero;
    String correo;
    String contraseña;

    void setId(long idM){
        id = idM;
    }
    long getId(){
        return id;
    }

    void setNombre(String nombreM){
        nombre = nombreM;
    }
    String getNombre(){
        return nombre;
    }

    void setDireccion(String direccionM){
        direccion = direccionM;
    }
    String getDireccion(){
        return direccion;
    }

    void  setNumero(int numeroM) {
        numero = numeroM;
    }
    int getNumero(){
        return numero;
    }

    void  setCorreo(String correoM){
        correo = correoM;
    }
    String getCorreo(){
        return correo;
    }

    void  setContraseña(String contraseñaM){
        contraseña = contraseñaM;
    }
    String getContraseña(){
        return contraseña;
    }
}
