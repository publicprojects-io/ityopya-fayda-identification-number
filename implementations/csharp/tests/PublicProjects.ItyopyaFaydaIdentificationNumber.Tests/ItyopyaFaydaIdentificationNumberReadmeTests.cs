// The README's code examples, run as tests so that the README cannot drift from the code.
// Generated from the same snippets as the README.
using System.Linq;
using Xunit;

namespace PublicProjects.Tests;

public class ItyopyaFaydaIdentificationNumberReadmeTests
{
    /// <summary>README: 1. Validate what the user typed</summary>
    [Fact]
    public void Tutorial1()
    {
        var typed = "1234 5678 9012";
        if (ItyopyaFaydaIdentificationNumber.Validate(typed) is null)
        {
            // Accept the value.
        }
        Assert.True(ItyopyaFaydaIdentificationNumber.IsValid(typed));
    }

    /// <summary>README: 2. Tell the user what is wrong</summary>
    [Fact]
    public void Tutorial2()
    {
        static string Message(ItyopyaFaydaIdentificationNumberError error) => error switch
        {
                ItyopyaFaydaIdentificationNumberError.Characters => "This number contains characters that are not allowed.",
                ItyopyaFaydaIdentificationNumberError.Length => "This number has the wrong number of characters.",
                ItyopyaFaydaIdentificationNumberError.Checksum => "This number looks mistyped: its check digit does not match.",
                ItyopyaFaydaIdentificationNumberError.Date => "The date of birth in this number is not a real date.",
                ItyopyaFaydaIdentificationNumberError.Structure => "This number does not follow the issuing rules.",
            _ => "This number is not valid.",
        };

        var error = ItyopyaFaydaIdentificationNumber.Validate("\u00a7234 5678 9012");
        Assert.Equal("This number contains characters that are not allowed.", error is { } e ? Message(e) : "");
    }

    /// <summary>README: 3. Keep the validated value</summary>
    [Fact]
    public void Tutorial3()
    {
        static string Record(ItyopyaFaydaIdentificationNumber id) => $"stored {id.Value.Length} characters";

        var id = ItyopyaFaydaIdentificationNumber.Parse("1234 5678 9012");
        Assert.Equal("123456789012", id.Value);
        Assert.Equal("stored 12 characters", Record(id));
    }

    /// <summary>README: 4. Normalize before storing</summary>
    [Fact]
    public void Tutorial4()
    {
        Assert.Equal("123456789012", ItyopyaFaydaIdentificationNumber.Compact("1234 5678 9012"));
    }

    /// <summary>README: 5. Check many values at once</summary>
    [Fact]
    public void Tutorial5()
    {
        string[] inputs = ["1234 5678 9012", "\u00a7234 5678 9012", ""];
        var accepted = inputs.Where(ItyopyaFaydaIdentificationNumber.IsValid).ToArray();
        Assert.Equal(new[] { "1234 5678 9012" }, accepted);

        var problems = inputs.Select(ItyopyaFaydaIdentificationNumber.Validate).Where(error => error is not null).ToArray();
        Assert.Equal(2, problems.Length);
    }

    /// <summary>README: 6. Catch an invalid value</summary>
    [Fact]
    public void Tutorial6()
    {
        var thrown = Assert.Throws<ItyopyaFaydaIdentificationNumberException>(() => ItyopyaFaydaIdentificationNumber.Parse("\u00a7234 5678 9012"));
        Assert.Equal(ItyopyaFaydaIdentificationNumberError.Characters, thrown.Error);
        Assert.False(ItyopyaFaydaIdentificationNumber.TryParse("\u00a7234 5678 9012", out _));
    }
}
