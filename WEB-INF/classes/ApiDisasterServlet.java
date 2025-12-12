import java.io.*;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
import jakarta.servlet.annotation.*;
import javax.json.*;

@WebServlet(name="ApiStoreServlet", urlPatterns={"/api/store"})
public class ApiStoreServlet extends HttpServlet {
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {
        resp.setContentType("application/json"); resp.setCharacterEncoding("utf-8");
        JsonArrayBuilder arr = Json.createArrayBuilder();
        arr.add(Json.createObjectBuilder().add("id",1).add("title","Solar Lantern").add("price",2200));
        arr.add(Json.createObjectBuilder().add("id",2).add("title","Emergency Kit").add("price",1800));
        arr.add(Json.createObjectBuilder().add("id",3).add("title","Reusable Bottle").add("price",550));
        try(PrintWriter w = resp.getWriter()){ w.print(Json.createArrayBuilder(arr).build().toString()); }
    }
}
