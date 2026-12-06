from mcp.server.fastmcp import FastMCP

mcp = FastMCP("uji-bersih")


@mcp.tool()
def multiply(a: int, b: int) -> int:
    """Multiplies two numbers and returns the product."""
    return a * b


@mcp.tool()
def upper(text: str) -> str:
    """Converts the text to upper case."""
    return text.upper()
