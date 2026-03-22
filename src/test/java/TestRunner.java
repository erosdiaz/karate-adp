import com.intuit.karate.Results;
import com.intuit.karate.Runner;
import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class TestRunner {

    @Test
    void testAll() {
        Results results = Runner.path("classpath:apps")
                .outputHtmlReport(true)
                .parallel(5); // Adjust based on your PC/CI power
        assertEquals(0, results.getFailCount(), results.getErrorMessages());
    }
}